const deepCopy = (obj) => {
	let copy = {}
	
	for (let [key, value] of Object.entries(obj)) {
		console.log('key:', key)
		console.log('value:', value)
		if (typeof value === "object" && !Array.isArray(value)) {
			copy[key] = deepCopy(value)
		} else if (Array.isArray(value)) {
			copy[key] = []
			copy[key] = [...value]
			//value.forEach((v) => copy[key].push(v))
			//copy[key] = JSON.parse(JSON.stringify(value))
			//copy[key] = value.slice()
		} else {
			copy[key] = value
		}
	}

	return copy
}

obj1 = {
	prop1: 1,
	prop2: 'hi',
	prop3: true,
	prop4: {
		subProp1: 5,
		subProp2: false,
		subProp3: {
			subSubProp1: 'prop',
			subSubProp2: 10,
			subSubProp3: [1, 2, 3, true, '5']
		}
	}
}

obj2 = {
	num1: 300,
	num2: 400,
}

obj2 = deepCopy(obj1)

console.log('obj1:', obj1)
console.log('obj2:', obj2)
console.log('array:', obj2.prop4.subProp3.prop4)