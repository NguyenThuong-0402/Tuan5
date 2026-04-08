# Giai đoạn 1: Build
FROM node:18-alpine AS build-stage
WORKDIR /app

# Trỏ đúng vào thư mục chứa package.json
COPY my-react-app/package*.json ./
RUN npm install

# Copy toàn bộ code của thư mục my-react-app vào
COPY my-react-app/ ./
RUN npm run build

# Giai đoạn 2: Serve
FROM nginx:stable-alpine

# Copy config nginx (nếu Thương có file nginx.conf ở ngoài)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy thành phẩm (Thương nhớ check kỹ là dist hay build nhé)
COPY --from=build-stage /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]