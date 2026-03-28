import os
import subprocess
import re

dir_path = r"d:\HellIsReal\DrakkarActive\src"

# 1. Restore the empty files
for root, _, files in os.walk(dir_path):
    for f in files:
        if f.endswith(('.tsx', '.ts')):
            full_path = os.path.join(root, f)
            if os.path.exists(full_path) and os.path.getsize(full_path) == 0:
                print(f"Restoring {full_path}")
                subprocess.run(["git", "checkout", "--", full_path], cwd=r"d:\HellIsReal\DrakkarActive")

# 2. Iterate again and do the replacement correctly!
for root, _, files in os.walk(dir_path):
    for f in files:
        if f.endswith(('.tsx', '.ts')):
            full_path = os.path.join(root, f)
            with open(full_path, "r", encoding="utf-8") as file:
                content = file.read()
            
            if 'e8596a' in content.lower() or 'd44a5a' in content.lower() or 'rgba(232, 89, 106, 0.3)' in content:
                new_content = content
                
                # Apply replacements
                new_content = new_content.replace('text-[#e8596a]', 'text-primary')
                new_content = new_content.replace('bg-[#e8596a]', 'bg-primary')
                new_content = new_content.replace('border-[#e8596a]', 'border-primary')
                new_content = new_content.replace('hover:text-[#e8596a]', 'hover:text-primary')
                new_content = new_content.replace('hover:bg-[#d44a5a]', 'hover:bg-primary/80')
                new_content = new_content.replace('bg-[#d44a5a]', 'bg-primary/80')
                
                # Careful regex replace for the shadow color
                new_content = re.sub(r'rgba\(232,\s*89,\s*106,\s*0\.3\)', 'rgba(68,165,189,0.3)', new_content)
                new_content = re.sub(r'#e8596a', 'var(--primary)', new_content)

                if new_content != content:
                    with open(full_path, "w", encoding="utf-8") as file:
                        file.write(new_content)
                    print(f"Patched {full_path}")
