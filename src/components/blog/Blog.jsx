import React, { useState } from 'react';
import { FaArrowRight, FaClock, FaCalendar } from 'react-icons/fa';
import BlogDetail from './BlogDetail';
import './Blog.css';

// Import blog images (you can replace these with your actual images)
import IMG1 from '../../assets/1.png';
import IMG2 from '../../assets/2.png';
import IMG3 from '../../assets/3.png';

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const articles = [
    {
      id: 1,
      title: 'Building Modern React Applications with Best Practices',
      excerpt: 'A comprehensive guide to building scalable and performant React applications using modern best practices, including component architecture, state management, and performance optimization techniques.',
      image: IMG1,
      date: 'January 15, 2024',
      readTime: '8 min read',
      category: 'React',
      author: 'Taha Rajati',
      tags: ['React', 'JavaScript', 'Performance', 'Best Practices'],
      content: `
        <h2>Introduction</h2>
        <p>React has evolved significantly over the years, and with it, the best practices for building modern applications. In this comprehensive guide, we'll explore the latest patterns and techniques that will help you build scalable, maintainable, and performant React applications.</p>
        
        <h2>1. Component Architecture</h2>
        <p>One of the most critical aspects of building React applications is establishing a solid component architecture. Here are the key principles:</p>
        <ul>
          <li><strong>Single Responsibility Principle:</strong> Each component should do one thing well</li>
          <li><strong>Composition over Inheritance:</strong> Use composition to build complex UIs from simpler components</li>
          <li><strong>Container/Presentational Pattern:</strong> Separate business logic from presentation</li>
        </ul>
        
        <h2>2. State Management</h2>
        <p>Choosing the right state management solution is crucial. Consider these options:</p>
        <ul>
          <li><strong>useState & useReducer:</strong> For local component state</li>
          <li><strong>Context API:</strong> For shared state across the component tree</li>
          <li><strong>Redux/Zustand:</strong> For complex global state management</li>
        </ul>
        
        <h2>3. Performance Optimization</h2>
        <p>Key techniques to improve React application performance:</p>
        <ul>
          <li>React.memo for preventing unnecessary re-renders</li>
          <li>useMemo and useCallback hooks for expensive computations</li>
          <li>Code splitting with React.lazy and Suspense</li>
          <li>Virtual scrolling for large lists</li>
        </ul>
        
        <h2>4. TypeScript Integration</h2>
        <p>Using TypeScript with React provides type safety and better developer experience. Define proper prop types, use interfaces for component props, and leverage TypeScript's powerful type inference.</p>
        
        <h2>Conclusion</h2>
        <p>Building modern React applications requires a solid understanding of these principles and patterns. By following these best practices, you'll create applications that are easier to maintain, more performant, and provide a better user experience.</p>
      `
    },
    {
      id: 2,
      title: 'Mastering TypeScript: Advanced Patterns and Techniques',
      excerpt: 'Dive deep into advanced TypeScript patterns including generics, utility types, conditional types, and how to leverage them to write more maintainable and type-safe code in your projects.',
      image: IMG2,
      date: 'February 10, 2024',
      readTime: '10 min read',
      category: 'TypeScript',
      author: 'Taha Rajati',
      tags: ['TypeScript', 'JavaScript', 'Type Safety', 'Advanced'],
      content: `
        <h2>Introduction</h2>
        <p>TypeScript has become an essential tool for modern JavaScript development. This guide will take you through advanced TypeScript patterns that will elevate your code quality and developer experience.</p>
        
        <h2>1. Generic Types</h2>
        <p>Generics are one of TypeScript's most powerful features, allowing you to write reusable, type-safe code:</p>
        <pre><code>function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>("Hello TypeScript");</code></pre>
        
        <h2>2. Utility Types</h2>
        <p>TypeScript provides several built-in utility types that make common type transformations easier:</p>
        <ul>
          <li><strong>Partial&lt;T&gt;:</strong> Makes all properties optional</li>
          <li><strong>Required&lt;T&gt;:</strong> Makes all properties required</li>
          <li><strong>Pick&lt;T, K&gt;:</strong> Constructs a type by picking specific properties</li>
          <li><strong>Omit&lt;T, K&gt;:</strong> Constructs a type by omitting specific properties</li>
        </ul>
        
        <h2>3. Conditional Types</h2>
        <p>Conditional types allow you to create types that depend on other types:</p>
        <pre><code>type NonNullable<T> = T extends null | undefined ? never : T;

type Example = NonNullable<string | null>; // string</code></pre>
        
        <h2>4. Mapped Types</h2>
        <p>Mapped types let you transform properties of existing types:</p>
        <pre><code>type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};</code></pre>
        
        <h2>5. Type Guards</h2>
        <p>Type guards help TypeScript narrow down types within conditional blocks:</p>
        <ul>
          <li>typeof guards for primitive types</li>
          <li>instanceof guards for class instances</li>
          <li>Custom type guards using 'is' keyword</li>
        </ul>
        
        <h2>Best Practices</h2>
        <ul>
          <li>Use strict mode in tsconfig.json</li>
          <li>Prefer interfaces over type aliases for object shapes</li>
          <li>Use unknown instead of any when type is truly unknown</li>
          <li>Leverage type inference when possible</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Mastering these advanced TypeScript patterns will significantly improve your code quality, catch bugs at compile time, and provide better IDE support. Start incorporating these patterns gradually into your projects.</p>
      `
    },
    {
      id: 3,
      title: 'CSS Grid vs Flexbox: Comprehensive Guide',
      excerpt: 'A detailed comparison between CSS Grid and Flexbox layout systems. Learn when to use each, their strengths and weaknesses, and how to combine them effectively for powerful layouts.',
      image: IMG3,
      date: 'March 5, 2024',
      readTime: '6 min read',
      category: 'CSS',
      author: 'Taha Rajati',
      tags: ['CSS', 'Grid', 'Flexbox', 'Layout', 'Web Design'],
      content: `
        <h2>Introduction</h2>
        <p>CSS Grid and Flexbox are two powerful layout systems in modern CSS. While they might seem similar, they're designed for different purposes. This guide will help you understand when to use each.</p>
        
        <h2>Flexbox: One-Dimensional Layout</h2>
        <p>Flexbox is designed for laying out items in a single dimension – either in a row or a column:</p>
        <h3>Best Use Cases for Flexbox:</h3>
        <ul>
          <li><strong>Navigation bars:</strong> Horizontal or vertical menu items</li>
          <li><strong>Card components:</strong> Aligning content within cards</li>
          <li><strong>Form layouts:</strong> Aligning labels and inputs</li>
          <li><strong>Centering content:</strong> Both horizontally and vertically</li>
        </ul>
        
        <h3>Key Flexbox Properties:</h3>
        <pre><code>.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}</code></pre>
        
        <h2>CSS Grid: Two-Dimensional Layout</h2>
        <p>CSS Grid excels at creating complex two-dimensional layouts with rows and columns:</p>
        <h3>Best Use Cases for Grid:</h3>
        <ul>
          <li><strong>Page layouts:</strong> Overall page structure with header, sidebar, content, and footer</li>
          <li><strong>Image galleries:</strong> Responsive photo grids</li>
          <li><strong>Card grids:</strong> Multiple cards in a responsive grid</li>
          <li><strong>Dashboard layouts:</strong> Complex layouts with overlapping content</li>
        </ul>
        
        <h3>Key Grid Properties:</h3>
        <pre><code>.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  grid-auto-rows: minmax(200px, auto);
}</code></pre>
        
        <h2>When to Use Each</h2>
        <table>
          <tr>
            <th>Scenario</th>
            <th>Use Flexbox</th>
            <th>Use Grid</th>
          </tr>
          <tr>
            <td>Navigation bar</td>
            <td>✓</td>
            <td></td>
          </tr>
          <tr>
            <td>Page layout</td>
            <td></td>
            <td>✓</td>
          </tr>
          <tr>
            <td>Card alignment</td>
            <td>✓</td>
            <td></td>
          </tr>
          <tr>
            <td>Image gallery</td>
            <td></td>
            <td>✓</td>
          </tr>
        </table>
        
        <h2>Combining Both</h2>
        <p>The real power comes from combining both! Use Grid for the overall page layout and Flexbox for component-level layouts:</p>
        <pre><code>/* Grid for page structure */
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
}

/* Flexbox for navigation */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}</code></pre>
        
        <h2>Conclusion</h2>
        <p>Both CSS Grid and Flexbox are essential tools in modern web development. Understanding their strengths allows you to choose the right tool for each layout challenge. Remember: Grid for two-dimensional layouts, Flexbox for one-dimensional layouts.</p>
      `
    }
  ];

  return (
    <section id="blog">
      <h5>Recent Posts</h5>
      <h2>Blog & Articles</h2>

      <div className="container blog__container">
        {articles.map((article, index) => (
          <article 
            key={article.id} 
            className="blog__item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="blog__image-container">
              <img src={article.image} alt={article.title} className="blog__image" />
              <div className="blog__category">{article.category}</div>
            </div>
            <div className="blog__content">
              <div className="blog__meta">
                <span className="blog__date">
                  <FaCalendar /> {article.date}
                </span>
                <span className="blog__read-time">
                  <FaClock /> {article.readTime}
                </span>
              </div>
              <h3 className="blog__title">{article.title}</h3>
              <p className="blog__excerpt">{article.excerpt}</p>
              <button 
                onClick={() => setSelectedArticle(article)} 
                className="blog__link"
              >
                Read More <FaArrowRight />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <BlogDetail 
          article={selectedArticle} 
          onClose={() => setSelectedArticle(null)} 
        />
      )}
    </section>
  );
};

export default Blog;
