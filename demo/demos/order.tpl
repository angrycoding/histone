{{* Order confirmation e-mail. Everything that comes from the customer is escaped. *}}

{{macro money(value)}}
	{{var cents = (value * 100)->toRound}}
	{{var rest = cents % 100}}
	{{return '€' + ((cents - rest) / 100) + '.' + rest->toString->padStart(2, '0')}}
{{/macro}}

{{var subtotal = this.items->reduce((sum, item) => sum + item.price * item.count, 0)}}
{{var discount = subtotal * this.discount / 100}}
{{var shipping = subtotal - discount >= this.freeShippingFrom ? 0 : this.shipping}}
{{var left = 'padding: 10px 0; border-bottom: 1px solid #8884; text-align: left'}}
{{var right = 'padding: 10px 0; border-bottom: 1px solid #8884; text-align: right'}}

<div style="max-width: 520px; margin: auto">

	<h1 style="font-size: 24px">Thank you, {{this.customer->htmlentities}}!</h1>

	<p>Your order will arrive on {{getDate('+' + this.deliveryDays + 'D')->toString('WW, D MMMM')}}.</p>

	<table style="width: 100%; border-collapse: collapse">

		{{for item in this.items}}
			<tr>
				<td style="{{left}}">{{item.name->htmlentities}} {{if item.count > 1}}× {{item.count}}{{/if}}</td>
				<td style="{{right}}">{{money(item.price * item.count)}}</td>
			</tr>
		{{else}}
			<tr><td style="{{left}}">The cart is empty</td></tr>
		{{/for}}

		{{if discount > 0}}
			<tr>
				<td style="{{left}}">Discount {{this.discount}}%</td>
				<td style="{{right}}">−{{money(discount)}}</td>
			</tr>
		{{/if}}

		<tr>
			<td style="{{left}}">Shipping</td>
			<td style="{{right}}">{{shipping ? money(shipping) : 'free'}}</td>
		</tr>

		<tr>
			<th style="{{left}}">Total</th>
			<th style="{{right}}">{{money(subtotal - discount + shipping)}}</th>
		</tr>

	</table>

</div>
