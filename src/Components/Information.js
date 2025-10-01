import {InformationLayout} from './InformationLayout';
import PropTypes from "prop-types";


export const Information = ({currentPlayer, isDraw, isGameEnded}) => {
	let status;
	if (isDraw) {
		status = 'Drawing';
	} else if (isGameEnded) {
		status = `Winner: ${currentPlayer}`;
	} else {
		status = `Next move: ${currentPlayer}`;
	}
	return (<InformationLayout status={status}/>)
};

Information.propTypes = {
	currentPlayer: PropTypes.oneOf(['X', '0']).isRequired,
	isDraw: PropTypes.bool.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
}


