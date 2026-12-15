export const renderBookOfTheMonthSection = () =>{
    return `

        <div class="book-month__container">
          <!-- Book Visual -->
          <div class="book-month__visual">
            <div class="book-month__book-stage">
              <!-- 3D Book will be added later -->
            </div>
          </div>

          <!-- Book Information -->
          <div class="book-month__content">
            <span class="book-month__eyebrow"> THE BOOK OF THE MONTH </span>

            <h2 class="book-month__title">
              A New Chapter
              <span>Awaits You</span>
            </h2>

            <p class="book-month__description">
              Dive into a timeless classic that continues to inspire generations
              of readers.
            </p>

            <div class="book-month__book-info">
              <h3 class="book-month__book-title">Pride and Prejudice</h3>

              <p class="book-month__author">Jane Austen</p>
            </div>

            <!-- Book Meta -->
            <div class="book-month__meta">
              <div class="book-month__meta-item">
                <span class="book-month__star">★</span>
                <span>4.7 (12.4k reviews)</span>
              </div>

              <div class="book-month__meta-item">
                <span>▤</span>
                <span>432 pages</span>
              </div>

              <div class="book-month__meta-item">
                <span>◷</span>
                <span>7h read</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="book-month__bottom">
              <button class="book-month__button">
                Start Reading
                <span>→</span>
              </button>

              <div class="book-month__countdown">
                <span class="book-month__countdown-title"> NEXT BOOK IN </span>

                <div class="book-month__timer">
                  <div class="book-month__time-unit">
                    <span>24</span>
                    <small>DAYS</small>
                  </div>

                  <span>:</span>

                  <div class="book-month__time-unit">
                    <span>12</span>
                    <small>HRS</small>
                  </div>

                  <span>:</span>

                  <div class="book-month__time-unit">
                    <span>08</span>
                    <small>MIN</small>
                  </div>

                  <span>:</span>

                  <div class="book-month__time-unit">
                    <span>35</span>
                    <small>SEC</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

    `
}