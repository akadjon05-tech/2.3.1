import PropTypes from 'prop-types';

export const FieldLayout = ({field, onCellClick}) => {
	return (
		<div style={{
			display: 'grid',
			gridTemplateColumns: 'repeat(3, 100px)',
			gap: '5px'
		}}>
			{field.map((cell, index) => (
				<button
					key={index}
					onClick={() => onCellClick(index)}
					disabled={cell !== ''}
					style={{
						width: '100px',
						height: '100px',
						fontSize: '24px'
					}}
				>
					{cell}
				</button>
			))}
		</div>
	);
};

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.oneOf(['X', '0', ''])).isRequired,
	onCellClick: PropTypes.func.isRequired,
};
