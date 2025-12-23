import requests
from bs4 import BeautifulSoup
import json
from datetime import datetime
import time

def scrape_beyondchats_blogs():
    """
    Scrapes the 5 oldest articles from the BeyondChats blog.
    URL: https://beyondchats.com/blogs/
    """
    
    url = "https://beyondchats.com/blogs/"
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
    
    try:
        print(f"Fetching {url}...")
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Find all article elements - adjust selector based on actual HTML structure
        articles = []
        
        # Look for common blog article containers
        article_elements = soup.find_all('article') or \
                          soup.find_all('div', class_=lambda x: x and ('blog' in x.lower() or 'article' in x.lower() or 'post' in x.lower())) or \
                          soup.find_all('div', class_='blog-card')
        
        print(f"Found {len(article_elements)} article elements")
        
        for element in article_elements:
            try:
                # Extract title
                title_elem = element.find(['h2', 'h3', 'h1'])
                title = title_elem.get_text(strip=True) if title_elem else "Unknown"
                
                # Extract link
                link_elem = element.find('a', href=True)
                link = link_elem.get('href', '') if link_elem else ''
                if link and not link.startswith('http'):
                    link = 'https://beyondchats.com' + link
                
                # Extract date if available
                date_elem = element.find(['time', 'span'], class_=lambda x: x and 'date' in x.lower())
                date = date_elem.get_text(strip=True) if date_elem else ""
                
                # Extract description/excerpt
                desc_elem = element.find(['p', 'div'], class_=lambda x: x and ('desc' in x.lower() or 'excerpt' in x.lower() or 'summary' in x.lower()))
                description = desc_elem.get_text(strip=True) if desc_elem else ""
                
                if title and link:
                    articles.append({
                        'title': title,
                        'link': link,
                        'date': date,
                        'description': description,
                        'scraped_at': datetime.now().isoformat()
                    })
            except Exception as e:
                print(f"Error extracting article: {e}")
                continue
        
        # If we didn't find articles, try a more generic approach
        if not articles:
            print("Using fallback extraction method...")
            # Look for all links that might be blog posts
            for a in soup.find_all('a', href=True):
                href = a.get('href', '')
                if 'blog' in href.lower() or '/posts/' in href.lower():
                    title = a.get_text(strip=True)
                    if title and len(title) > 5:  # Filter out short links
                        if not href.startswith('http'):
                            href = 'https://beyondchats.com' + href
                        articles.append({
                            'title': title,
                            'link': href,
                            'date': '',
                            'description': '',
                            'scraped_at': datetime.now().isoformat()
                        })
        
        # Remove duplicates based on link
        seen = set()
        unique_articles = []
        for article in articles:
            if article['link'] not in seen:
                seen.add(article['link'])
                unique_articles.append(article)
        
        articles = unique_articles
        
        # Get the 5 oldest (last page means oldest articles)
        # Assuming oldest are at the end, take the last 5
        articles = articles[-5:] if len(articles) >= 5 else articles
        
        print(f"\nExtracted {len(articles)} articles:")
        for i, article in enumerate(articles, 1):
            print(f"\n{i}. {article['title']}")
            print(f"   Link: {article['link']}")
            if article['date']:
                print(f"   Date: {article['date']}")
        
        # Save to JSON for later use
        with open('scraped_articles.json', 'w', encoding='utf-8') as f:
            json.dump(articles, f, indent=2, ensure_ascii=False)
        
        print("\n✓ Articles saved to scraped_articles.json")
        return articles
        
    except requests.RequestException as e:
        print(f"Error fetching URL: {e}")
        return []
    except Exception as e:
        print(f"Error: {e}")
        return []

if __name__ == "__main__":
    articles = scrape_beyondchats_blogs()
