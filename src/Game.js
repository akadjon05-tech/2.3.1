import {useState} from "react";
import {GameLayout} from "./Components/GameLayout";
import {Field} from "./Components/Field";
import {Information} from "./Components/Information";

export const Game = () => {
	const [currentPlayer, setCurrentPlayer] = useState('X');
	const [isGameEnded, setIsGameEnded] = useState(false);
	const [isDraw, setIsDraw] = useState(false);
	const [field, setField] = useState(Array(9).fill(''));

	const WIN_PATTERNS = [
		[0, 1, 2], [3, 4, 5], [6, 7, 8], // горизонтали
		[0, 3, 6], [1, 4, 7], [2, 5, 8], // вертикали
		[0, 4, 8], [2, 4, 6] // диагонали
	];

	const checkWin = (currentField) => {
		for (const pattern of WIN_PATTERNS) {
			const [a, b, c] = pattern;
			if (currentField[a] && currentField[a] === currentField[b] && currentField[a] === currentField[c]) {
				return currentField[a];
			}
		}
		return null;
	};

	// Исправленная функция проверки ничьи
	const checkDraw = (currentField) => {
		return currentField.every(cell => cell !== '') && !checkWin(currentField);
	};

	// Исправленный обработчик клика
	const handleCellClick = (index) => {
		// Правильное условие: выходим, если ячейка занята ИЛИ игра завершена
		if (field[index] !== '' || isGameEnded) {
			return;
		}

		// Вся логика обновления состояния внутри функции
		const newField = [...field];
		newField[index] = currentPlayer;
		setField(newField);

		const winner = checkWin(newField);
		if (winner) {
			setIsGameEnded(true);
		} else if (checkDraw(newField)) {
			setIsGameEnded(true);
			setIsDraw(true);
		} else {
			// Правильное переключение игрока (строка '0', а не число 0)
			setCurrentPlayer(currentPlayer === 'X' ? '0' : 'X');
		}
	};

	const handleRestart = () => {
		setCurrentPlayer('X');
		setIsGameEnded(false);
		setIsDraw(false);
		setField(Array(9).fill(''));
	};

	return (
		<GameLayout
			information={
				<Information
					currentPlayer={currentPlayer}
					isGameEnded={isGameEnded}
					isDraw={isDraw}
				/>
			}
			field={
				<Field
					field={field}
					onCellClick={handleCellClick} // Исправлена опечатка в имени пропса
				/>
			}
			onRestart={handleRestart}

		/>
	);
};
