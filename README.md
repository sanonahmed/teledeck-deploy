# Teledeck Kid Space

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/sanonahmed/teledeck-deploy)

## Setup (বাংলা)

1. Neon (neon.tech)-এ নতুন project বানিয়ে connection link কপি করুন।
2. উপরের **Deploy to Render** বাটনে চাপ দিন, নিজের Render account দিয়ে sign in করুন।
3. Deploy-এর সময় মানগুলো বসান:
   - `DATABASE_URL` = আপনার Neon connection link
   - `LICENSE_KEY` = Provider-এর দেওয়া license key
   - `PARENT_URL` = Provider-এর দেওয়া parent address
   - `ADMIN_PASSWORD` = আপনার পছন্দের admin password
4. Deploy শেষ হলে আপনার site-এর `/setup` page খুলে setup সম্পন্ন করুন।
5. তারপর `/admin` থেকে Telegram connect করুন।

এই repo-তে শুধু তৈরি (compiled) version আছে। License key ছাড়া space চলবে না।
