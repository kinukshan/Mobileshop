import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';

export default function TestimonialsSection() {
  const reviews = [
    {
      id: 'rev1',
      name: 'Kasun Wijesiri',
      date: '2026-05-10',
      rating: 5,
      content: 'Bought my iPhone 15 Pro here. Exceptional customer service, they delivered it to my apartment in Colombo 3 within 3 hours! Hand-delivered, fully sealed, and verified original.',
      location: 'Colombo 3'
    },
    {
      id: 'rev2',
      name: 'Dilki Perera',
      date: '2026-06-01',
      rating: 5,
      content: 'Very reliable store. Checking out was frictionless, prices are actually lower than most shops on Galle Road. They even helped configure my eSIM. Highly recommended mobile retailer!',
      location: 'Dehiwala'
    },
    {
      id: 'rev3',
      name: 'Mohamed Shazni',
      date: '2026-06-12',
      rating: 5,
      content: 'Excellent after-sales support. I had an issue with my Samsung charging block and they replaced it instantly model-to-model under warranty. Pure professionalism.',
      location: 'Mount Lavinia'
    }
  ];

  return (
    <SectionWrapper id="testimonials" headingId="testimonials-heading" className="bg-white">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-primary uppercase tracking-wider font-mono">
          Local Customer Stories
        </span>
        <h2 id="testimonials-heading" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-1.5 font-sans">
          Loved by Sri Lankans
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600">
          We have built a strong reputation of dependability and authenticity. Don&apos;t just take our word for it—see what local clients say.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <article 
            key={review.id} 
            itemScope 
            itemType="https://schema.org/Review"
            className="border border-slate-150 p-6 md:p-8 rounded-xl bg-slate-50 flex flex-col justify-between"
            id={review.id}
          >
            <div>
              {/* Accessible Star Ratings using unicode */}
              <div 
                className="text-amber-500 text-lg flex gap-1 mb-4" 
                aria-label={`Rating: ${review.rating} out of 5 stars`}
                itemProp="reviewRating" 
                itemScope 
                itemType="https://schema.org/Rating"
              >
                <meta itemProp="ratingValue" content={review.rating.toString()} />
                <meta itemProp="bestRating" content="5" />
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
              </div>

              {/* Review Content body */}
              <p itemProp="reviewBody" className="text-sm sm:text-base text-slate-700 italic leading-relaxed">
                &ldquo;{review.content}&rdquo;
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-sans">
              <div>
                <span itemProp="author" itemScope itemType="https://schema.org/Person">
                  <span itemProp="name" className="font-bold text-slate-800 text-sm block">
                    {review.name}
                  </span>
                </span>
                <span className="text-slate-400 font-mono mt-0.5 block">{review.location}, Sri Lanka</span>
              </div>
              <time itemProp="datePublished" dateTime={review.date} className="font-mono font-semibold">
                {review.date}
              </time>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
