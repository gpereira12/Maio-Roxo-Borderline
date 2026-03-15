import os
from PIL import Image, ImageEnhance, ImageFilter

def enhance_image(input_path, output_path):
    print(f"Processando: {input_path}")
    
    # Abrir imagem
    img = Image.open(input_path).convert("RGBA")
    
    # 1. Ajuste de Contraste (muito sutil)
    enhancer = ImageEnhance.Contrast(img)
    img = enhancer.enhance(1.05)
    
    # 2. Nitidez Neutra (removendo o boost de 1.5)
    enhancer = ImageEnhance.Sharpness(img)
    img = enhancer.enhance(1.0)
    
    # 3. Suavização Cinematográfica (Soft Focus)
    # Em vez de Unsharp Mask agressivo, vamos usar um Gaussian Blur milimétrico
    img = img.filter(ImageFilter.GaussianBlur(radius=0.6))
    
    # 4. Leve ajuste de Saturação
    enhancer = ImageEnhance.Color(img)
    img = enhancer.enhance(1.02)
    
    # Salvar resultado
    # Vamos salvar como PNG para manter qualidade máxima, 
    # mas o Next.js pode otimizar depois
    img.save(output_path, "PNG", optimize=True)
    print(f"Imagem salva em: {output_path}")

if __name__ == "__main__":
    asset_path = "/Users/gabrielpereira/Desktop/Nexus/Maio Roxo/lp-maio-roxo/public/assets/banner_original.png"
    # Salvar sobrepondo o original ou criando um 'enhanced'
    # Como o Hero aponta para banner_original.png, vou salvar uma cópia e depois decidir
    enhanced_path = "/Users/gabrielpereira/Desktop/Nexus/Maio Roxo/lp-maio-roxo/public/assets/banner_enhanced.png"
    
    enhance_image(asset_path, enhanced_path)
    
    # Após validar, o usuário pode decidir trocar o nome
