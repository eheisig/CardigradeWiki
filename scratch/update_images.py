import re
import os

filepath = '/Users/emmaheisig/CardigradeWiki/Cards.md'

with open(filepath, 'r') as f:
    content = f.read()

# Pattern to find the img tags and extract the path
pattern = r'<img class="card-img" src="{{ \'/assets/images/cards/([^/]*)\' \| relative_url }}"'
replacement = r'<img class="card-img" src="{{ \'/assets/images/cards/\1\' | relative_url }}" data-full-src="{{ \'/assets/images/cards/full/\1\' | relative_url }}"'

new_content = re.sub(pattern, replacement, content)

with open(filepath, 'w') as f:
    f.write(new_content)

print("Successfully updated image tags in Cards.md")
