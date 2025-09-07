import React from 'react';
import './blog.css';

const Blog = () => {
  return (
    <section className="blog-section">
      <div className="blog-content">
        <h2>
          The Future <br />
          of <span className="highlight">Quality Health</span>
        </h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed. Nibh est sit lobortis id semper.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed. Nibh est sit lobortis id semper.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus feugiat lectus risus sed ullamcorper. Auctor semper fermentum volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed. Nibh est sit lobortis id semper.
        </p>
        <a href="#" className="learn-more">
          Learn More &rarr;
        </a>
      </div>
      <div className="blog-image">
        <img src={`${process.env.PUBLIC_URL}/Capture2.PNG`} alt="Doctor consulting patient" />
      </div>
    </section>
  );
};

export default Blog;
