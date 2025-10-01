import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// 1. Interface for a single player's game stats
export interface Player {
  userId: string;         // Firebase ID
  name: string;
  correctCount: number;
  incorrectCount: number;
}

// 2. Interface for the game configuration
export interface GameSettings {
  amountOfPlayers: number;
  totalQuestions: number;
  category: string;
  difficulty: string;
  questionType: string;
}

// 3. Interface for the overall game state
export interface GameState {
  status: 'setup' | 'playing' | 'completed';
  settings: GameSettings | null;
  players: Player[];
  currentQuestionIndex: number;
  currentTurnIndex: number; // Index of the player whose turn it is
  questions: any[];       // We'll fill this with the TriviaQuestion[] type later
}

const initialState: GameState = {
  status: 'setup',
  settings: null,
  players: [],
  currentQuestionIndex: 0,
  currentTurnIndex: 0,
  questions: []
};

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  // BehaviorSubject holds the current state and emits it to subscribers
  private _gameState = new BehaviorSubject<GameState>(initialState);

  // Observable exposes the state for components to subscribe to
  public gameState$: Observable<GameState> = this._gameState.asObservable();

  constructor() {}

  /**
   * Getter for the current state value (synchronous access)
   */
  getCurrentState(): GameState {
    return this._gameState.value;
  }

  /**
   * Method to update the game state from any component
   */
  updateState(newState: Partial<GameState>): void {
    const currentState = this.getCurrentState();
    const updatedState = { ...currentState, ...newState } as GameState;
    this._gameState.next(updatedState);
  }
}
