
import BookItem from "./BookItem"

export default function BookList() {
	
	const llibres = ["Gaston 10", "El mago del Kremlin", "Real Book"];

	return <section>
			{llibres.map( (bookItem) => <BookItem key={bookItem} name={bookItem} />)}
		</section>;	
}