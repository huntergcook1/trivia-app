import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Base URL for the Open Trivia Database (standard API for this project)
const TRIVIA_API_URL = 'https://opentdb.com/api.php';

// 1. Interface for a single trivia question
export interface TriviaQuestion {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[]; // This is an array of strings
}

// 2. Interface for the entire API response
export interface TriviaResponse {
  response_code: number;
  results: TriviaQuestion[]; // 'results' is an array of TriviaQuestion objects
}

@Injectable({
  providedIn: 'root'
})
export class Trivia { // Note: The class name might be 'TriviaService' depending on the CLI default
  // We'll use 'Trivia' here, matching your file name
  // Inject the HttpClient into the service's constructor
  constructor(private http: HttpClient) { }

  /**
   * Fetches trivia questions based on user's setup choices.
   * @param amount The number of questions to get.
   * @param category The category ID.
   * @param difficulty The difficulty level (easy, medium, hard).
   * @param type The question type (multiple, boolean).
   */
  getQuestions(
    amount: number,
    category: string,
    difficulty: string,
    type: string
  ): Observable<TriviaResponse> {
    // 1. Construct the API URL with query parameters
    const params = `?amount=${amount}&category=${category}&difficulty=${difficulty}&type=${type}`;
    const url = TRIVIA_API_URL + params;

    // 2. Make the HTTP GET request
    return this.http.get<TriviaResponse>(url);
  }
}