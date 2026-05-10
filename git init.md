git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ThisaruDissanayake/Sasnakaapeaurudu2026-master.git
git push -u origin main

npm install -g vercel
vercel login
# First-time interactive deploy (links project to Vercel/Git)
vercel
# To deploy directly to production
vercel --prod