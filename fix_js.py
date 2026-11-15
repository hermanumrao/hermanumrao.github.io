with open('js/main.js', 'r', encoding='utf-8') as f:
    content = f.read()
    
old_sort = ".sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));"
new_sort = ".sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0) || new Date(b.updated_at) - new Date(a.updated_at));"

content = content.replace(old_sort, new_sort)

with open('js/main.js', 'w', encoding='utf-8') as f:
    f.write(content)
