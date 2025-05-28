#!/bin/bash
docker run -d \
  --name nodify-db \
  -p 27017:27017 \
  -v /var/docker-volumes/nodify:/data/db \
  mongo
