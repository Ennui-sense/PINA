import "./NotFoundPage.scss";

import Link from "~/components/ui/Link/Link";

import glassesImageSrc from "~/assets/images/glasses.png";

const NotFoundPage = () => {
  return (
    <>
      <title>PINA. | Страница не найдена</title>

      <main>
        <section className="not-found">
          <div className="not-found__inner container">
            <img
              src={glassesImageSrc}
              alt=""
              className="not-found__image"
              width={620}
              height={745}
            />

            <div className="not-found__body">
              <div className="not-found__info">
                <p className="not-found__code">404</p>
                <h1 className="not-found__title">Страница не найдена</h1>
                <p className="not-found__description">
                  Кажется, эта страница не выдержала градуса.
                  <br />
                  Вернитесь туда, где всё на своих местах?
                </p>
              </div>

              <Link withArrow className="not-found__link" href="/">
                На главную
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default NotFoundPage;
