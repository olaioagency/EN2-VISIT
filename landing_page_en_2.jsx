<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Route EN2 - La Route 66 du Portugal</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 0; color: #333; }
    header { background: url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee') center/cover no-repeat; height: 90vh; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; }
    header::after { content: ""; position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
    header .content { position: relative; color: #fff; max-width: 700px; }
    header h1 { font-size: 2.5rem; margin-bottom: 1rem; }
    header p { font-size: 1.2rem; margin-bottom: 1.5rem; }
    header a { background: #facc15; padding: 12px 24px; border-radius: 25px; text-decoration: none; color: #000; font-weight: bold; }
    section { padding: 60px 20px; max-width: 1000px; margin: auto; }
    h2 { text-align: center; margin-bottom: 30px; font-size: 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
    .card { border: 1px solid #ddd; border-radius: 15px; padding: 20px; text-align: center; background: #fff; }
    .cta { background: #fef9c3; text-align: center; padding: 60px 20px; }
    form { display: grid; gap: 10px; max-width: 400px; margin: auto; }
    input { padding: 12px; border: 1px solid #ccc; border-radius: 10px; }
    button { background: #facc15; padding: 12px; border: none; border-radius: 20px; font-weight: bold; cursor: pointer; }
  </style>
</head>
<body>
  <!-- Hero -->
  <header>
    <div class="content">
      <h1>Vivez l’aventure sur la Route Nationale 2</h1>
      <p>739 km du nord au sud du Portugal, une expérience unique et authentique.</p>
      <a href="#contact">Créer mon road trip EN2</a>
    </div>
  </header>

  <!-- Pourquoi EN2 -->
  <section>
    <h2>Pourquoi choisir la Route EN2 ?</h2>
    <div class="grid">
      <div class="card">La plus longue route du Portugal : 739 km</div>
      <div class="card">Traverse 11 districts et 35 villes</div>
      <div class="card">Comparée à la mythique Route 66</div>
      <div class="card">Gastronomie, vins et culture locale</div>
    </div>
  </section>

  <!-- Packs -->
  <section style="background:#f9fafb">
    <h2>Nos Packs Road Trip</h2>
    <div class="grid">
      <div class="card">
        <h3>Pack Express (5 jours)</h3>
        <p>Les incontournables pour un premier aperçu.</p>
      </div>
      <div class="card">
        <h3>Pack Découverte (10 jours)</h3>
        <p>Gastronomie, culture et nature.</p>
      </div>
      <div class="card">
        <h3>Pack Aventure (15 jours)</h3>
        <p>Immersion totale, villages secrets et expériences locales.</p>
      </div>
    </div>
  </section>

  <!-- CTA final -->
  <section id="contact" class="cta">
    <h2>Prêt à vivre votre aventure ?</h2>
    <p>Recevez gratuitement un itinéraire personnalisé pour votre voyage sur l’EN2</p>
    <form>
      <input type="text" placeholder="Votre nom" required />
      <input type="email" placeholder="Votre email" required />
      <button type="submit">Recevoir mon itinéraire</button>
    </form>
  </section>
</body>
</html>
