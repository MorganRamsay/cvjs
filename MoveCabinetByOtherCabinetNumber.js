// add options to position a cabinet on wall in relation to another cabinet using its cabinet number

if (![ASM_CLASS_BASE, ASM_CLASS_UPPER, ASM_CLASS_TALL, ASM_CLASS_ACSRY, ASM_CLASS_VANITY].includes(_cab.CLASS)) {
	return;
}

const __paramNameL = 'MR_WALL_POS_LEFT';
const __paramNameC = 'MR_WALL_POS_CENTER';
const __paramNameR = 'MR_WALL_POS_RIGHT';
const __paramNameT = 'MR_WALL_POS_TOP';
const __paramNameO = 'MR_WALL_POS_OFFSET';
const __paramNameOC = 'MR_WALL_POS_OFFSET_CENTER';
const __paramNameN = 'MR_WALL_POS_CABNO';
const __fieldNameL = 'MR: Align 1) Left (Button)';
const __fieldNameC = 'MR: Align 2) Center (Button)';
const __fieldNameR = 'MR: Align 3) Right (Button)';
const __fieldNameT = 'MR: Align 4) Top (Button)';
const __fieldNameO = 'MR: Align 5a) Offset From Anchor';
const __fieldNameOC = 'MR: Align 5b) From Center (Override)';
const __fieldNameN = 'MR: Align 6) Reference Cab # (-1 = Wall)';

const __options = [
	[__paramNameL, __fieldNameL, VAL_BOOL, 0],
	[__paramNameC, __fieldNameC, VAL_BOOL, 0],
	[__paramNameR, __fieldNameR, VAL_BOOL, 0],
	[__paramNameT, __fieldNameT, VAL_BOOL, 0],
	[__paramNameO, __fieldNameO, VAL_MEASUREMENT, 0],
	[__paramNameOC, __fieldNameOC, VAL_BOOL, 0],
	[__paramNameN, __fieldNameN, VAL_INTEGER, -1],
];

__options.forEach(([__paramName, __fieldName, __fieldType, __fieldDef]) => {
    if (_cab.Evaluate(__paramName) === null) {
    	_cab.SetParameter(__paramName, __fieldDef, __fieldType);
        _cab.ModifyParameter(__paramName, PARMOD_STYLE, PARSTYLE_ATTRIBUTE);
        _cab.ModifyParameter(__paramName, PARMOD_DESC, __fieldName);
    } else {
        if (_cab.Evaluate(__paramName) !== __fieldName) {
            _cab.ModifyParameter(__paramName, PARMOD_DESC, __fieldName);
        }
    }
});


// exit when setup incomplete
if (!_cab.HasParameter(__paramNameOC)) {
	return;
}

const __wallFace = _cab.GetParent();
const __wall = __wallFace.GetParent();
const __offset = _cab.GetParameterValue(__paramNameO) || 0;
const __cabno = _cab.GetParameterValue(__paramNameN) || -1;

let ref_left = 0;
let ref_width = __wall.DX;

if (__cabno > -1) {
	const targetCabinet = _cabutils.getCabinetByNumber(__wallFace, __cabno);
	if (targetCabinet !== null) {
		ref_left = targetCabinet.X;
		ref_width = targetCabinet.DX;
	}
}

let alignment = null;
let param_to_reset = null;

if (_cab.GetParameterValue(__paramNameL) === 1) {
	alignment = 'left';
	param_to_reset = __paramNameL;
} else if (_cab.GetParameterValue(__paramNameC) === 1) {
	alignment = 'center';
	param_to_reset = __paramNameC;
} else if (_cab.GetParameterValue(__paramNameR) === 1) {
	alignment = 'right';
	param_to_reset = __paramNameR;
} else if (_cab.GetParameterValue(__paramNameT) === 1) {
	alignment = 'top';
	param_to_reset = __paramNameT;
} 

if (alignment && param_to_reset) {
	let newX;
	
	if (alignment === 'left') {
		newX = ref_left + __offset;
	} else if (alignment === 'center') {
		newX = ref_left + ref_width / 2 - _cab.DX / 2;
	} else if (alignment === 'right') {
		newX = ref_left + ref_width - _cab.DX - __offset;
	} else if (alignment === 'top') {
		const newY = __wall.DY - _cab.DY - __offset;
		_cab.Y = newY;
		_cab.SetParameter(param_to_reset, 0, VAL_BOOL);
		return;
	}
		
	if (alignment !== 'center') {
		if (_cab.GetParameterValue(__paramNameOC) === 1) {
			newX += alignment === 'right' ? _cab.DX / 2 : -_cab.DX / 2;
		}
	}
	
	_cab.X = newX;
	_cab.SetParameter(param_to_reset, 0, VAL_BOOL);
}
