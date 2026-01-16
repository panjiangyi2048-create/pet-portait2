
# SoulPetsUS - Shopify Integration Guide

This project is designed to run as a standalone React application that can be embedded into a Shopify store.

## 1. Hosting on GitHub & Deployment
1. Create a new repository on GitHub.
2. Copy these files to your local machine.
3. Initialize git: `git init`, `git add .`, `git commit -m "initial commit"`.
4. Push to GitHub: `git remote add origin <your-url>`, `git push -u origin main`.
5. Deploy to **Vercel** or **Netlify** (highly recommended) for a production-ready URL.

## 2. Embedding in Shopify
To use this customizer on your Shopify site:

### Step A: Create a Custom Liquid Section
In your Shopify Theme, go to **Edit Code** > **Sections** > **Add a new section** called `pet-customizer.liquid`.

### Step B: The Liquid Code
```liquid
<div id="soulpets-root-container" style="min-height: 800px;">
  <!-- We embed the React App via iframe or a script tag -->
  <iframe 
    src="https://your-deployed-app-url.vercel.app/" 
    style="width:100%; height:1000px; border:none;"
    id="customizer-iframe"
  ></iframe>
</div>

<script>
  // Listen for messages from the React app to add items to Shopify Cart
  window.addEventListener('message', function(event) {
    if (event.data.type === 'ADD_TO_CART') {
      let formData = {
        'items': [{
          'id': YOUR_PRODUCT_VARIANT_ID, // You can pass this via settings
          'quantity': 1,
          'properties': event.data.payload
        }]
      };

      fetch(window.Shopify.routes.root + 'cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      .then(response => {
        window.location.href = '/cart';
      })
      .catch((error) => {
        console.error('Error:', error);
      });
    }
  }, false);
</script>
```

### Step C: Create a Page
Create a new page in Shopify and assign the template/section you just created.
