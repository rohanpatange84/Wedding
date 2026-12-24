# डिजिटल मराठी लग्नपत्रिका (Digital Marathi Wedding Invitation)

## गणेशाचा फोटो कसा जोडायचा (Adding the Ganesh Image)

1. दिलेला गणेशाचा फोटो `public/ganesh.png` या नावाने सेव्ह करा (किंवा तुमचा स्वतःचा फोटो वापरा).
2. दुसरा फोटो किंवा थेट URL वापरायचा असल्यास `src/App.jsx` मधील `WEDDING_CONFIG.ganeshImage` मध्ये बदल करा.
   *(फोटो नसल्यास आपोआप पारंपरिक कलश चिन्ह दिसेल, त्यामुळे तुटलेला फोटो दिसणार नाही.)*

## कसे चालवायचे (How to Run Locally)

1. Zip फाईल Extract करा.
2. Terminal मध्ये project folder उघडा.
3. खालील commands रन करा:

```bash
cd marathi-wedding-invitation
npm install
npm run dev
```

4. Browser मध्ये दिलेली local link (`http://localhost:5173`) उघडा.
