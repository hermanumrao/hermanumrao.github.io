import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Add See More Articles
articles_repl = r'''<div class="articles-grid" id="articles-grid"></div>
        <div class="see-more-wrap" style="margin-top: 2rem; text-align: center;">
          <a href="https://in.linkedin.com/in/herman-singh-umrao/recent-activity/articles/" target="_blank" rel="noopener" class="btn btn-outline">See More Articles on LinkedIn</a>
        </div>'''
content = re.sub(r'<div class="articles-grid" id="articles-grid"></div>', articles_repl, content)

# Add See More Videos
videos_repl = r'''<div class="videos-grid" id="videos-grid"></div>
          <div class="see-more-wrap" style="margin-top: 2rem; text-align: center;">
            <a href="https://www.youtube.com/channel/UCd98NkpFay5RNE637jaNeXw" target="_blank" rel="noopener" class="btn btn-outline">See More Videos on YouTube</a>
          </div>'''
content = re.sub(r'<div class="videos-grid" id="videos-grid"></div>', videos_repl, content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
