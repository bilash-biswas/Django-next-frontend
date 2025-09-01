'use client'

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { 
  fetchQuestions, 
  createQuestion, 
  updateQuestion, 
  deleteQuestion,
  setEditingQuestion,
  clearError 
} from "@/store/questionSlice";
import QuestionForm from "./QuestionForm";
import QuestionItem from "./QuestionItem";

const QuestionList = () => {
  const dispatch = useAppDispatch();
  const { 
    items: questions = [], 
    loading = false, 
    error = null,
    editingQuestion 
  } = useAppSelector((state) => state.questions || {});

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchQuestions());
  }, [dispatch]);

  const handleCreate = async (questionData) => {
    try {
      await dispatch(createQuestion(questionData)).unwrap();
      setShowForm(false);
    } catch (error) {
      console.error("Error creating question:", error);
    }
  };

  const handleUpdate = async (id, questionData) => {
    try {
      await dispatch(updateQuestion({ id, questionData })).unwrap();
      dispatch(setEditingQuestion(null));
    } catch (error) {
      console.error("Error updating question:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteQuestion(id)).unwrap();
    } catch (error) {
      console.error("Error deleting question:", error);
    }
  };

  const handleEdit = (id) => {
    dispatch(setEditingQuestion(id));
  };

  const handleCancelEdit = () => {
    dispatch(setEditingQuestion(null));
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-8">Loading questions...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Questions</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium"
          disabled={loading}
        >
          {showForm ? "Cancel" : "Add New Question"}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
          <button onClick={handleClearError} className="float-right font-bold">
            ×
          </button>
        </div>
      )}

      {showForm && (
        <QuestionForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="space-y-4">
        {questions.map((question) => (
          <QuestionItem
            key={question.id}
            question={question}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
            isEditing={editingQuestion === question.id}
            onCancelEdit={handleCancelEdit}
          />
        ))}
      </div>

      {questions.length === 0 && !loading && !showForm && (
        <div className="text-center py-12 text-gray-500">
          <h3 className="text-xl font-semibold mb-2">No questions yet</h3>
          <p className="mb-4">Create your first question to get started!</p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium"
          >
            Create First Question
          </button>
        </div>
      )}

      {/* Debug info */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h4 className="font-semibold mb-2">Debug Info:</h4>
        <p>Total questions: {questions.length}</p>
        <p>Editing question ID: {editingQuestion || "None"}</p>
        <p>Loading: {loading ? "Yes" : "No"}</p>
        {questions.length > 0 && (
          <div className="mt-2">
            <p className="text-sm">First question keys: {Object.keys(questions[0]).join(", ")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionList;