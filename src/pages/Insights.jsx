import Icon from '../components/common/Icon'
import { useSiteData } from '../api/useSiteData'
import { blogPosts as fallbackBlogPosts } from '../data/blogPosts'

export default function Insights({ go }) {
  const blogPosts = useSiteData('/blog-posts', fallbackBlogPosts)
  return (
    <section className="inner-page insights-page">
      <div className="page-title split">
        <div>
          <span className="eyebrow">FROM THE DRAWING BOARD</span>
          <h1>
            Ideas that make
            <br />
            <i>building simpler.</i>
          </h1>
        </div>
        <p>Practical notes on planning, design and construction for a more confident home-building journey.</p>
      </div>

      <div className="insights-grid">
        {blogPosts.map((post) => (
          <article key={post.number}>
            <div className="insight-topline">
              <span>{post.number}</span>
              <small>{post.category}</small>
            </div>
            <div className="insight-content">
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
            <div className="insight-footer">
              <span>{post.readTime}</span>
              <button className="text-btn" onClick={() => go('contact')}>
                Discuss this <Icon type="arrow" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
