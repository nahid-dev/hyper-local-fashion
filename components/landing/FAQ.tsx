import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion'

const FAQ = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-[800px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Frequently Asked Questions</h2>
            <p className="text-text-secondary text-lg">Everything you need to know about shopping with us.</p>
          </div>

          <div>
            <Accordion className="w-full">
              {[
                {
                  value: "item-1",
                  question: "How fast is delivery?",
                  answer: "Most orders are delivered within 1 to 2 hours of confirmation by the store. Delivery times may vary slightly based on traffic and exact distance from the boutique to your location.",
                },
                {
                  value: "item-2",
                  question: "Can I return products?",
                  answer: "Yes, we offer a simple 7-day return policy for unused items with original tags attached. You can initiate a return right from your order history in the app.",
                },
                {
                  value: "item-3",
                  question: "How do I pay for orders?",
                  answer: "We accept mobile banking (bKash, Nagad), credit/debit cards, and Cash on Delivery (COD). You can choose your preferred payment method at checkout.",
                },
                {
                  value: "item-4",
                  question: "Can I order from multiple stores at once?",
                  answer: "Currently, orders are processed per store to ensure the fastest delivery time. If you wish to buy from multiple stores, you'll need to place separate orders for each.",
                },
                {
                  value: "item-5",
                  question: "Which areas do you currently serve?",
                  answer: "We are currently operating in major neighborhoods of Dhaka including Gulshan, Banani, Dhanmondi, Uttara, and Mirpur. We are expanding to new areas and cities soon.",
                },
              ].map(({ value, question, answer }) => (
                <AccordionItem key={value} value={value}>
                  <AccordionTrigger className="text-lg font-medium text-left cursor-pointer">{question}</AccordionTrigger>
                  <AccordionContent className="text-text-secondary text-base leading-relaxed">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
  )
}

export default FAQ