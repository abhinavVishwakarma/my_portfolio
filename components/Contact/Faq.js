import '../../style/contact.css'

const Faq = ({ data }) => {
    return (
        <details className="mt-4 border-b-2 border-white pb-4">
            <summary className="text-2xl">{data.question}</summary>

            <p className="text-2xl mt-6 text-white">{data.answer}</p>
        </details>
    )
};

export default Faq;