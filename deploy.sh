#!/bin/bash
set -e

echo "Memulai proses deployment PRAS inc..."

# 1. Ambil perubahan terbaru dari Git
if [ -d .git ]; then
  echo "Menarik kode terbaru dari Git..."
  git pull origin main
fi

# 2. Deteksi otomatis Docker network yang dipakai nginx-proxy-manager jika NPM_NETWORK belum diset
if [ -z "$NPM_NETWORK" ]; then
  DETECTED_NET=$(docker inspect nginx-proxy-manager --format '{{range $k, $v := .NetworkSettings.Networks}}{{$k}}{{"\n"}}{{end}}' 2>/dev/null | head -n 1)
  if [ -n "$DETECTED_NET" ]; then
    export NPM_NETWORK="$DETECTED_NET"
    echo "Menggunakan Docker network NPM: $NPM_NETWORK"
  else
    echo "Peringatan: container nginx-proxy-manager tidak terdeteksi, fallback ke network '${NPM_NETWORK:-nginx-proxy-manager_default}'."
  fi
fi

# 3. Hentikan & bersihkan container lama
echo "Menghapus container lama..."
docker compose down || true
docker rm -f pras-web || true

# 4. Rebuild & jalankan container baru
echo "Building & starting container pras-web..."
docker compose up -d --build

# 5. Bersihkan image lama yang tidak terpakai
echo "Membersihkan image tidak terpakai..."
docker image prune -f

echo "Deployment selesai! Arahkan Nginx Proxy Manager ke http://pras-web:80"
