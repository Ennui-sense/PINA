import "./ContactMethods.scss";

import Section from "~/components/ui/Section/Section";

import { CONTACT_METHODS } from "~/data/contacts";

const ContactMethods = () => {
  return (
    <Section
      sectionClassName="contact-methods"
      title="PINA. на связи"
      slogan="Выбирайте, где удобнее"
    >
      <div className="contact-methods__inner">
        <ul className="contact-methods__list">
          {CONTACT_METHODS.map(({ id, label, Icon, description, href }) => (
            <li className="contact-methods__item" key={id}>
              <a href={href} className="contact-methods__link">
                <Icon />

                <div className="contact-methods__link-body">
                  <p className="contact-methods__link-label">{label}</p>
                  {description && (
                    <p className="contact-methods__link-description">
                      {description}
                    </p>
                  )}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default ContactMethods;
