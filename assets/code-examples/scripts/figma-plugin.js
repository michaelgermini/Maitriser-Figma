// Exemple de plugin Figma simple pour générer des composants

// Ce plugin démontre comment créer un plugin Figma basique
// qui génère des composants automatiquement

// Manifest du plugin (figma.manifest)
const manifest = {
  name: "Component Generator",
  id: "component-generator",
  api: "1.0.0",
  main: "plugin.js",
  ui: "ui.html",
  permissions: ["currentuser"]
};

// Code principal du plugin
figma.showUI(__html__, { width: 400, height: 600 });

figma.ui.onmessage = (msg) => {
  if (msg.type === 'generate-button') {
    generateButton(msg.options);
  }
  if (msg.type === 'generate-card') {
    generateCard(msg.options);
  }
  if (msg.type === 'create-component') {
    createComponentFromSelection();
  }
};

// Fonction pour générer un bouton
async function generateButton(options) {
  const { variant, size, text, icon } = options;

  // Créer le rectangle de fond
  const button = figma.createRectangle();
  button.name = `Button/${variant}/${size}`;
  button.fills = getButtonFill(variant);
  button.cornerRadius = 8;
  button.resize(120, 44);

  // Créer le texte
  const buttonText = figma.createText();
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  buttonText.characters = text || "Button";
  buttonText.fontSize = getButtonFontSize(size);
  buttonText.fills = getButtonTextFill(variant);

  // Positionner le texte
  buttonText.x = button.width / 2 - buttonText.width / 2;
  buttonText.y = button.height / 2 - buttonText.height / 2;

  // Grouper les éléments
  const buttonGroup = figma.group([button, buttonText], figma.currentPage);
  buttonGroup.name = `Button ${variant} ${size}`;

  // Créer le composant
  const component = figma.createComponent();
  component.resize(buttonGroup.width, buttonGroup.height);
  component.appendChild(buttonGroup);

  // Définir les propriétés du composant
  component.name = `Button/${variant}/${size}`;

  figma.currentPage.appendChild(component);
  figma.viewport.scrollAndZoomIntoView([component]);

  figma.closePlugin(`Button ${variant} ${size} créé!`);
}

// Fonction pour générer une carte
async function generateCard(options) {
  const { variant, size } = options;

  // Créer le conteneur de la carte
  const card = figma.createFrame();
  card.name = `Card/${variant}`;
  card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  card.strokes = [{ type: 'SOLID', color: { r: 0.9, g: 0.9, b: 0.9 } }];
  card.strokeWeight = 1;
  card.cornerRadius = 12;
  card.resize(320, 200);

  // Créer l'image placeholder
  const image = figma.createRectangle();
  image.name = "Card Image";
  image.fills = [{ type: 'SOLID', color: { r: 0.95, g: 0.95, b: 0.95 } }];
  image.resize(320, 120);
  image.cornerRadius = 12;

  // Créer le titre
  const title = figma.createText();
  await figma.loadFontAsync({ family: "Inter", style: "SemiBold" });
  title.characters = "Card Title";
  title.fontSize = 18;
  title.fills = [{ type: 'SOLID', color: { r: 0.13, g: 0.13, b: 0.13 } }];

  // Créer la description
  const description = figma.createText();
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  description.characters = "This is a description of the card content.";
  description.fontSize = 14;
  description.fills = [{ type: 'SOLID', color: { r: 0.43, g: 0.43, b: 0.43 } }];

  // Positionner les éléments
  title.x = 16;
  title.y = 140;

  description.x = 16;
  description.y = 170;
  description.resize(288, 40);

  // Ajouter à la carte
  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(description);

  // Appliquer l'auto-layout
  card.layoutMode = "VERTICAL";
  card.primaryAxisSizingMode = "AUTO";
  card.counterAxisSizingMode = "FIXED";
  card.primaryAxisAlignItems = "MIN";
  card.counterAxisAlignItems = "MIN";
  card.itemSpacing = 12;
  card.paddingTop = 16;
  card.paddingRight = 16;
  card.paddingBottom = 16;
  card.paddingLeft = 16;

  figma.currentPage.appendChild(card);
  figma.viewport.scrollAndZoomIntoView([card]);

  figma.closePlugin(`Card ${variant} créée!`);
}

// Utilitaires
function getButtonFill(variant) {
  const fills = {
    primary: [{ type: 'SOLID', color: { r: 0.31, g: 0.27, b: 0.9 } }],
    secondary: [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }],
    tertiary: [{ type: 'SOLID', color: { r: 0.95, g: 0.95, b: 0.95 } }]
  };
  return fills[variant] || fills.primary;
}

function getButtonTextFill(variant) {
  const fills = {
    primary: [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }],
    secondary: [{ type: 'SOLID', color: { r: 0.31, g: 0.27, b: 0.9 } }],
    tertiary: [{ type: 'SOLID', color: { r: 0.22, g: 0.22, b: 0.22 } }]
  };
  return fills[variant] || fills.primary;
}

function getButtonFontSize(size) {
  const sizes = {
    sm: 14,
    md: 16,
    lg: 18
  };
  return sizes[size] || sizes.md;
}

// Interface utilisateur HTML (ui.html)
const uiHtml = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            padding: 20px;
            margin: 0;
        }
        .form-group {
            margin-bottom: 16px;
        }
        label {
            display: block;
            margin-bottom: 4px;
            font-weight: 500;
        }
        select, input, button {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 14px;
        }
        button {
            background: #4f46e5;
            color: white;
            border: none;
            cursor: pointer;
            margin-top: 16px;
        }
        button:hover {
            background: #4338ca;
        }
    </style>
</head>
<body>
    <h3>Component Generator</h3>

    <div class="form-group">
        <label for="component-type">Type de composant:</label>
        <select id="component-type">
            <option value="button">Button</option>
            <option value="card">Card</option>
        </select>
    </div>

    <div id="button-options">
        <div class="form-group">
            <label for="button-variant">Variant:</label>
            <select id="button-variant">
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="tertiary">Tertiary</option>
            </select>
        </div>

        <div class="form-group">
            <label for="button-size">Size:</label>
            <select id="button-size">
                <option value="sm">Small</option>
                <option value="md">Medium</option>
                <option value="lg">Large</option>
            </select>
        </div>

        <div class="form-group">
            <label for="button-text">Text:</label>
            <input type="text" id="button-text" value="Button">
        </div>
    </div>

    <div id="card-options" style="display: none;">
        <div class="form-group">
            <label for="card-variant">Variant:</label>
            <select id="card-variant">
                <option value="default">Default</option>
                <option value="featured">Featured</option>
                <option value="compact">Compact</option>
            </select>
        </div>
    </div>

    <button id="generate">Generate Component</button>

    <script>
        const componentType = document.getElementById('component-type');
        const buttonOptions = document.getElementById('button-options');
        const cardOptions = document.getElementById('card-options');
        const generateBtn = document.getElementById('generate');

        componentType.addEventListener('change', (e) => {
            if (e.target.value === 'button') {
                buttonOptions.style.display = 'block';
                cardOptions.style.display = 'none';
            } else {
                buttonOptions.style.display = 'none';
                cardOptions.style.display = 'block';
            }
        });

        generateBtn.addEventListener('click', () => {
            const type = componentType.value;

            if (type === 'button') {
                const options = {
                    type: 'generate-button',
                    variant: document.getElementById('button-variant').value,
                    size: document.getElementById('button-size').value,
                    text: document.getElementById('button-text').value
                };
                parent.postMessage(options, '*');
            } else {
                const options = {
                    type: 'generate-card',
                    variant: document.getElementById('card-variant').value
                };
                parent.postMessage(options, '*');
            }
        });
    </script>
</body>
</html>
`;
