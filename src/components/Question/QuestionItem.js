'use client'

import { useState } from "react";
import QuestionForm from "./QuestionForm";

const QuestionItem = ({ 
  question, 
  onEdit, 
  onDelete, 
  onUpdate, 
  isEditing, 
  onCancelEdit 
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleUpdate = (updatedQuestionData) => {
    onUpdate(question.id, updatedQuestionData);
  };

  const handleDelete = () => {
    onDelete(question.id);
    setShowConfirm(false);
  };

  if (isEditing) {
    return (
      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-4">
        <QuestionForm
          question={question}
          onSubmit={handleUpdate}
          onCancel={onCancelEdit}
        />
      </div>
    );
  }

  return (
    <div className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow mb-4 ${
      !question.is_active ? "opacity-70 bg-gray-50" : ""
    }`}>
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-semibold text-gray-800">{question.title}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          question.is_active 
            ? "bg-green-100 text-green-800" 
            : "bg-red-100 text-red-800"
        }`}>
          {question.is_active ? "Active" : "Inactive"}
        </span>
      </div>

      <p className="text-gray-600 mb-3">{question.question_text}</p>

      <div className="flex justify-between items-center mb-3 text-sm text-gray-500">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded capitalize">
          {question.question_type}
        </span>
        <span>Created: {new Date(question.created_at).toLocaleDateString()}</span>
      </div>

      {/* Display choices if available */}
      {question.choices && question.choices.length > 0 && (
        <div className="bg-gray-50 p-3 rounded mb-3">
          <h5 className="font-medium text-sm text-gray-700 mb-2">Choices:</h5>
          <ul className="space-y-1">
            {question.choices.map((choice, index) => (
              <li key={index} className={`text-sm px-2 py-1 rounded ${
                choice.is_correct 
                  ? "bg-green-100 text-green-800 border border-green-200" 
                  : "bg-white text-gray-700 border border-gray-200"
              }`}>
                {choice.choice_text}
                {choice.is_correct && " ✓"}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex space-x-2 pt-3 border-t border-gray-200">
        <button 
          onClick={() => onEdit(question.id)} 
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
        >
          Edit
        </button>

        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
          >
            Delete
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Are you sure?</span>
            <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs">
              Yes
            </button>
            <button onClick={() => setShowConfirm(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-2 py-1 rounded text-xs">
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionItem;