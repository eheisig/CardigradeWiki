# 🃏 Cardigrades Wiki — Contributor Guide

Welcome to the internal documentation for the Cardigrades Wiki. This wiki is built using **Jekyll** and the **Just the Docs** theme, hosted on GitHub Pages.

## 📁 Project Structure

- `Cards.md`: The main page for the card list. Uses HTML blocks for card formatting.
- `Rules.md`, `Glossary.md`, `History.md`: Regular Markdown files for game content.
- `assets/images/cards/`: Thumbnail images for cards (150px wide recommended).
- `assets/images/cards/full/`: High-resolution card images for the lightbox.
- `_includes/head_custom.html`: Custom scripts (like the lightbox) and CSS links.
- `_config.yml`: Site-wide configuration (Title, URL, BaseURL).

---

## 🃏 Adding or Editing Cards

Cards are managed manually in `Cards.md` using a specific HTML structure to ensure consistent layout and lightbox functionality.

### Example Card Entry

```html
### 🚀 Card Name

<div class="card-entry">
  <img class="card-img" 
       src="{{ '/assets/images/cards/FileName.png' | relative_url }}" 
       data-full-src="{{ '/assets/images/cards/full/FileName.png' | relative_url }}" 
       alt="Card Name">
  <div class="card-details">
    <div class="card-stats">
      <span class="stat-pill"><span class="lbl">Cost</span>3⚡</span>
      <span class="stat-pill"><span class="lbl">Power</span>3</span>
      <span class="stat-pill"><span class="lbl">Health</span>2</span>
    </div>
    <p><strong>Ability Name:</strong> <em>Ability description text.</em><br>
    <strong>Block:</strong> Block effect description.</p>
  </div>
</div>
```

### ⚠️ Important Rules for `Cards.md`
1. **No Backslashes in Paths**: Do NOT escape the single quotes in the `relative_url` filter. Use `{{ '/path' | relative_url }}`.
2. **Case Sensitivity**: Filenames must match exactly (e.g., `Astrograde.png` is different from `astrograde.png`).
3. **Lightbox**: The `data-full-src` attribute is what the lightbox uses when you click the image. Make sure this points to the high-res version in the `full/` folder.

---

## 🖼️ Managing Images

- **Thumbnails**: Place in `assets/images/cards/`.
- **Full Size**: Place in `assets/images/cards/full/`.
- **Format**: `.png` is preferred for quality, but `.webp` or `.jpg` also work as long as the file extension in `Cards.md` matches.

---

## 🛠️ Local Development

If you have Ruby and Jekyll installed locally:

1. Install dependencies:
   ```bash
   bundle install
   ```
2. Start the server:
   ```bash
   bundle exec jekyll serve
   ```
3. View at: `http://localhost:4000/CardigradeWiki/`

---

## 🚀 Deployment

The site deploys automatically via GitHub Actions whenever you push to the `main` branch. You can monitor the progress in the **Actions** tab of the GitHub repository.
