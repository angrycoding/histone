{{*
	Generates TypeScript types from any JSON. The same field can have
	different types in different objects, or be missing in some of them.
*}}

{{var unique = (list => list->group(x => x)->keys)}}
{{var flatten = (lists => lists->reduce((result, list) => result + list, []))}}
{{var isList = (x => x->isArray && x->toJSON->startsWith('['))}}
{{var isObject = (x => x->isArray && !isList(x))}}

{{macro typeOf(samples, indent)}}

	{{var describe = self.callee}}
	{{var inner = indent + '\t'}}
	{{var objects = samples->filter(isObject)}}
	{{var lists = samples->filter(isList)}}
	{{var others = samples->filter(x => !x->isArray)}}

	{{var types = unique(others->map(x => (
		x->isString ? 'string' : x->isNumber ? 'number' : x->isBoolean ? 'boolean' : 'null'
	)))}}

	{{var field = (name => {{
		{{var having = objects->filter(object => object->has(name))}}
		{{var key = /^[a-z_$][\w$]*$/i->test(name) ? name : name->toJSON}}
		{{var optional = having->length < objects->length ? '?' : ''}}
		{{return inner + key + optional + ': ' + describe(having->map(object => object[name]), inner) + ';\n'}}
	}})}}

	{{var objectType = objects->length ? [
		'{\n' + unique(flatten(objects->map(object => object->keys)))->map(field)->join + indent + '}'
	] : []}}

	{{var item = lists->length ? describe(flatten(lists), indent) : ''}}
	{{var listType = lists->length ? [(item->includes(' | ') ? '(' + item + ')' : item) + '[]'] : []}}

	{{var all = types + objectType + listType}}
	{{return all->length ? all->join(' | ') : 'unknown'}}

{{/macro}}

{{return 'export type Root = ' + typeOf([this], '') + ';\n'}}
