#!/bin/bash
docker run -d \
  --name nodeapi-db \
  -p 27017:27017 \
  -v /var/docker-volumes/nodeapi:/data/db \
  mongo
