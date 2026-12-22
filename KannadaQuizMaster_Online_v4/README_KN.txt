ಕನ್ನಡ ಕ್ವಿಜ್ ಮಾಸ್ಟರ್ – Version 4

ಈ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ಕನ್ನಡ ಕ್ವಿಜ್ ಆಟ, ಹಂತಗಳು, ಪ್ರಶ್ನೆ ನಿರ್ವಹಣೆ, JSON backup/import, Supabase Auth login ಮತ್ತು cloud question sync ಕೋಡ್ ಇದೆ.

ಆರಂಭಿಸಲು:
1. ಮೊದಲು SETUP_CLOUD_KN.txt ಓದಿ.
2. cloud-config.js ನಲ್ಲಿ ನಿಮ್ಮ Supabase Project URL ಮತ್ತು anon/public key ಹಾಕಿ.
3. supabase_schema.sql ಅನ್ನು Supabase SQL Editor ನಲ್ಲಿ ರನ್ ಮಾಡಿ.
4. Supabase Authentication ನಲ್ಲಿ admin user ರಚಿಸಿ; ಅದರ UUID ಅನ್ನು admin_users ಪಟ್ಟಿಗೆ SQL ಮೂಲಕ ಸೇರಿಸಿ.
5. HTTPS hosting ಅಥವಾ localhost ಮೂಲಕ index.html ತೆರೆಯಿರಿ.

ಭದ್ರತೆ: service_role/secret key ಅಥವಾ database password ಅನ್ನು frontend ಫೈಲ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ಇಡಬೇಡಿ.

Supabase ಸಿದ್ಧವಾಗುವವರೆಗೆ ಸ್ಥಳೀಯ ಆಟ ಮತ್ತು JSON ಬ್ಯಾಕಪ್ ಬಳಸಬಹುದು. Player profile/score cloud sync ಇಲ್ಲ. APK build ಆಗಿಲ್ಲ.

ಫೈಲ್‌ಗಳು:
index.html – ಮುಖ್ಯ ಪುಟ
styles.css – ವಿನ್ಯಾಸ
app.js – ಆಟ, admin login ಮತ್ತು cloud sync
cloud-config.js – ಸಾರ್ವಜನಿಕ Supabase config
supabase_schema.sql – tables ಮತ್ತು RLS policies
SETUP_CLOUD_KN.txt – ಹಂತ ಹಂತದ cloud setup
manifest.webmanifest, sw.js, icon.svg – PWA ಬೆಂಬಲ
