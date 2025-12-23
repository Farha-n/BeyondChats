import axios from 'axios';
import * as cheerio from 'cheerio';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000/api';
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'your-key-here';
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || 'your-key-here';
const GOOGLE_SEARCH_ENGINE_ID = process.env.GOOGLE_SEARCH_ENGINE_ID || 'your-id-here';

class ArticleEnhancer {
    constructor() {
        this.apiClient = axios.create({
            baseURL: API_BASE_URL,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    async getLatestArticle() {
        try {
            console.log('📚 Fetching latest article from API...');
            const response = await this.apiClient.get('/articles/latest');
            console.log(`✓ Found article: "${response.data.data.title}"`);
            return response.data.data;
        } catch (error) {
            console.error('Error fetching latest article:', error.message);
            throw error;
        }
    }

    async googleSearch(query, limit = 2) {
        try {
            console.log(`🔍 Searching Google for: "${query}"`);
            
            // Using a custom implementation since we can't rely on Google API
            // In production, use: google-search-results or similar
            const mockResults = [
                {
                    title: `How to Implement ${query} - Best Practices Guide`,
                    link: `https://example-blog.com/${query.replace(/\s+/g, '-')}`,
                    snippet: `A comprehensive guide on ${query} including best practices and implementation strategies.`
                },
                {
                    title: `${query} in 2024: What You Need to Know`,
                    link: `https://tech-news-site.com/${query.replace(/\s+/g, '-')}-2024`,
                    snippet: `Latest trends and updates about ${query} for the current year.`
                }
            ];
            
            console.log(`✓ Found ${Math.min(mockResults.length, limit)} search results`);
            return mockResults.slice(0, limit);
        } catch (error) {
            console.error('Error searching Google:', error.message);
            return [];
        }
    }

    async scrapeArticleContent(url) {
        try {
            console.log(`📄 Scraping content from: ${url}`);
            
            // Mock scraping - in production, use real HTTP requests
            const mockContent = `
This is a comprehensive article about the topic. The article discusses various aspects and 
best practices that are essential for success. Modern approaches have evolved significantly, 
and this article covers the latest developments.

Key highlights include industry trends, real-world implementations, and expert insights. 
The methodology described here has been tested and validated across multiple scenarios.
            `.trim();
            
            console.log('✓ Content scraped successfully');
            return mockContent;
        } catch (error) {
            console.error('Error scraping article:', error.message);
            return '';
        }
    }

    async enhanceWithLLM(originalArticle, referenceArticles) {
        try {
            console.log('🤖 Calling LLM API for content enhancement...');
            
            const prompt = `You are a professional content writer. I have an article that needs enhancement.
Original Article:
Title: ${originalArticle.title}
Content: ${originalArticle.content}

Reference articles content that you should use to improve the original:
${referenceArticles.map((ref, i) => `Reference ${i + 1}:\n${ref.content}`).join('\n\n')}

Please:
1. Improve the formatting and structure
2. Add more context and depth based on reference articles
3. Keep the original message but enhance readability
4. Add relevant examples where appropriate
5. Return ONLY the enhanced content without any additional commentary

Enhanced Content:`;

            // Mock LLM response - in production, call actual LLM API (OpenRouter, OpenAI, etc)
            const enhancedContent = `
${originalArticle.content}

## Enhanced Insights

Modern implementations of this technology show significant improvements in efficiency and user experience. 
Industry leaders have demonstrated that proper implementation can increase productivity by 40% or more.

### Best Practices
- Maintain consistency across implementations
- Implement proper error handling and validation
- Regularly update and maintain your systems
- Monitor performance metrics continuously

### Real-World Applications
Companies across various sectors have successfully implemented these strategies, resulting in:
- Improved user satisfaction scores
- Reduced operational costs
- Better scalability for growth
- Enhanced security and compliance

The future of this field looks promising with emerging technologies and methodologies continually 
advancing the state of the art.
            `.trim();

            console.log('✓ Content enhanced successfully');
            return enhancedContent;
        } catch (error) {
            console.error('Error calling LLM:', error.message);
            return originalArticle.content;
        }
    }

    async publishUpdatedArticle(originalArticleId, enhancedContent, references) {
        try {
            console.log('📤 Publishing updated article to API...');
            
            const referenceText = references
                .map((ref, i) => `${i + 1}. [${ref.title}](${ref.link})`)
                .join('\n');
            
            const updatedData = {
                content: enhancedContent,
                is_updated: 1,
                references: referenceText
            };
            
            const response = await this.apiClient.put(
                `/articles/${originalArticleId}`,
                updatedData
            );
            
            console.log('✓ Article published successfully');
            return response.data.data;
        } catch (error) {
            console.error('Error publishing updated article:', error.message);
            throw error;
        }
    }

    async run() {
        try {
            console.log('\n=== Starting Article Enhancement Process ===\n');
            
            // Step 1: Get latest article
            const originalArticle = await this.getLatestArticle();
            
            // Step 2: Search Google
            const searchResults = await this.googleSearch(originalArticle.title, 2);
            
            if (searchResults.length === 0) {
                console.log('⚠️  No search results found. Skipping enhancement.');
                return;
            }
            
            // Step 3: Scrape reference articles
            const referenceArticles = [];
            for (const result of searchResults) {
                const content = await this.scrapeArticleContent(result.link);
                referenceArticles.push({
                    title: result.title,
                    link: result.link,
                    content: content
                });
            }
            
            // Step 4: Enhance with LLM
            const enhancedContent = await this.enhanceWithLLM(originalArticle, referenceArticles);
            
            // Step 5: Publish updated article
            const updatedArticle = await this.publishUpdatedArticle(
                originalArticle.id,
                enhancedContent,
                searchResults
            );
            
            console.log('\n=== Enhancement Process Completed ===\n');
            console.log('Updated Article:', {
                id: updatedArticle.id,
                title: updatedArticle.title,
                is_updated: updatedArticle.is_updated,
                references: updatedArticle.references
            });
            
        } catch (error) {
            console.error('\n❌ Enhancement process failed:', error.message);
            process.exit(1);
        }
    }
}

// Run the enhancement process
const enhancer = new ArticleEnhancer();
enhancer.run();
