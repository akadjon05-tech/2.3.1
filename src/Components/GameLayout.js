import PropTypes from 'prop-types';

export const GameLayout = ({information, field, onRestart}) => {
	return (
		<div style={{
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			gap: '20px',
			padding: '20px'
		}}>
			{information}
			{field}
			<button onClick={onRestart}>
				Начать заново
			</button>
		</div>
	);
};

GameLayout.propTypes = {
	information: PropTypes.node.isRequired,
	field: PropTypes.node.isRequired,
	onRestart: PropTypes.func.isRequired,
};
