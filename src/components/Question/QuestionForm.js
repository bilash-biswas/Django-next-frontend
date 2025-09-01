import { useState } from "react";

const QuestionForm = ({ question, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: question?.title || "",
    question_text: question?.question_text || "",
    question_type: question?.question_type || "text",
    is_active: question?.is_active ?? true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Question Form submitting:", formData);
    onSubmit(formData);

    // Only reset if creating new question
    if (!question) {
      setFormData({
        title: "",
        question_text: "",
        question_type: "text",
        is_active: true,
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="question-form">
      <h3>{question ? "Edit Question" : "Create New Question"}</h3>

      <div className="form-group">
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter question title"
        />
      </div>

      <div className="form-group">
        <label>Question Text:</label>
        <textarea
          name="question_text"
          value={formData.question_text}
          onChange={handleChange}
          rows="4"
          required
          placeholder="Enter the question"
        />
      </div>

      <div className="form-group">
        <label>Question Type:</label>
        <select
          name="question_type"
          value={formData.question_type}
          onChange={handleChange}
        >
          <option value="text">Text Answer</option>
          <option value="multiple_choice">Multiple Choice</option>
          <option value="boolean">True/False</option>
        </select>
      </div>

      <div className="form-group checkbox">
        <label>
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
          />
          Active
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-success">
          {question ? "Update" : "Create"}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default QuestionForm;
