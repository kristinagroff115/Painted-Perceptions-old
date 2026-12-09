const MemoirInquirySection = ({ backgroundImage, inquiries = [] }) => {
  return (
    <section
      className="memoir-inquiry-section"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="memoir-inquiry-grid">
          {inquiries.map((inquiry) => (
            <form className={`memoir-inquiry-card ${inquiry.variant || ""}`} key={inquiry.title}>
              <h2>{inquiry.title}</h2>
              {inquiry.subtitle && <p>{inquiry.subtitle}</p>}
              <div className="memoir-form-fields">
                {inquiry.fields.map((field) => (
                  <label
                    className={`${field.type === "textarea" ? "memoir-field-wide" : ""} ${field.className || ""}`}
                    key={field.name}
                  >
                    <span>{field.label}</span>
                    {field.type === "select" ? (
                      <select name={field.name} defaultValue="">
                        <option value="" disabled>
                          {field.placeholder}
                        </option>
                        {field.options.map((option) => (
                          <option value={option} key={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea name={field.name} placeholder={field.placeholder}></textarea>
                    ) : field.type === "checkbox" ? (
                      <span className="memoir-checkbox">
                        <input type="checkbox" name={field.name} />
                        {field.placeholder}
                      </span>
                    ) : (
                      <input type={field.type || "text"} name={field.name} placeholder={field.placeholder} />
                    )}
                  </label>
                ))}
              </div>
              <button type="submit" className="designBtn">
                {inquiry.buttonLabel}
              </button>
            </form>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoirInquirySection;
