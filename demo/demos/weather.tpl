{{*
	The template loads the data itself. There are no callbacks and no "await":
	loadJSON looks like any other function. Weather is provided by open-meteo.com
*}}

{{var load = (place => loadJSON('https://api.open-meteo.com/v1/forecast', [data: [
	latitude: place[0],
	longitude: place[1],
	current: 'temperature_2m,weather_code',
	daily: 'temperature_2m_max,temperature_2m_min,weather_code',
	forecast_days: 5,
	timezone: 'auto'
]]))}}

{{var icon = (code => (
	code = 0 ? '☀️' : code <= 2 ? '🌤️' : code = 3 ? '☁️' : code <= 48 ? '🌫️' :
	code <= 67 ? '🌧️' : code <= 77 ? '🌨️' : code <= 82 ? '🌧️' : code <= 86 ? '🌨️' : '⛈️'
))}}

{{var degrees = (value => value->toRound + '°')}}

<style>
	.cities { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
	section { padding: 16px; border: 1px solid #8884; border-radius: 12px; }
	h2 { margin: 0; font-size: 17px; }
	.now { margin: 4px 0 12px; font-size: 34px; }
	.days { display: flex; justify-content: space-between; text-align: center; font-size: 13px; line-height: 1.6; }
	small { opacity: .6; }
</style>

<div class="cities">
	{{for city:place in this}}
		{{var weather = load(place)}}
		<section>
			<h2>{{city->htmlentities}}</h2>
			<div class="now">{{icon(weather.current.weather_code)}} {{degrees(weather.current.temperature_2m)}}</div>
			<div class="days">
				{{for i:day in weather.daily.time}}
					<div>
						{{day->toDate('Y-M-D')->toString('W')}}<br>
						{{icon(weather.daily.weather_code[i])}}<br>
						{{degrees(weather.daily.temperature_2m_max[i])}}<br>
						<small>{{degrees(weather.daily.temperature_2m_min[i])}}</small>
					</div>
				{{/for}}
			</div>
		</section>
	{{/for}}
</div>
