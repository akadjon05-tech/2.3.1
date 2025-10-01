import PropTypes from "prop-types";

export const InformationLayout = ({status}) => {
	return (
		<div>
			<div2>{status}</div2>
		</div>
	)
};

InformationLayout.propTypes = {
	status: PropTypes.string.isRequired,
}
