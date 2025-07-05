import { useForm } from "react-hook-form";
import { useState } from "react";
import './App.css';

// Component to display successful submission
function SuccessPage({ lastName, firstName }) {
  return (
    <section className="form-success">
      <h2 className="form-success__title">
        Thank you, {lastName} {firstName}!
      </h2>
      <p className="form-success__message">Your data has been submitted successfully.</p>
    </section>
  );
}

// Form for entering first and last name
function NameForm({ onSuccess }) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    onSuccess(data);
  };

  return (
    <div className="form-wrapper">
      <form className="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="form__group">
          <label className="form__label" htmlFor="lastName">Last name:</label>
          <input
            id="lastName"
            className="form__input"
            {...register("lastName", { required: "Last name is required" })}
            placeholder="Enter your last name"
          />
          {errors.lastName && (
            <span className="form__error">{errors.lastName.message}</span>
          )}
        </div>
        <div className="form__group">
          <label className="form__label" htmlFor="firstName">First name:</label>
          <input
            id="firstName"
            className="form__input"
            {...register("firstName", { required: "First name is required" })}
            placeholder="Enter your first name"
          />
          {errors.firstName && (
            <span className="form__error">{errors.firstName.message}</span>
          )}
        </div>

        <button className="form__button" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

// Main application component
function App() {
  const [successData, setSuccessData] = useState(null);

  return (
    <div className="App">
      {successData ? (
        <SuccessPage
          firstName={successData.firstName}
          lastName={successData.lastName}
        />
      ) : (
        <NameForm onSuccess={setSuccessData} />
      )}
    </div>
  );
}

export default App;


