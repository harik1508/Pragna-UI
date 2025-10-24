import React from 'react';

type DealBoxProps = {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  boxStyle?: string;
  buttonStyle?: string;
};

function DealBox({ title, subtitle, description, buttonText, boxStyle, buttonStyle }: DealBoxProps) {
  return (
    <div className={`deals-box ${boxStyle || ''}`}>
      <h4>{title}</h4>
      <h2>{subtitle}</h2>
      <span>{description}</span>
      <button className={`dealsbutton ${buttonStyle || ''}`}>{buttonText}</button>
    </div>
  );
}

export default function Deals() {
  return (
    <section className="deals">
      <DealBox
        title="Crazy Deals"
        subtitle="Buy 2 Get 1 Free"
        description="The Classic Books is on sale at Pragna"
        buttonText="Learn More"
      />
      <DealBox
        title="Crazy Deals"
        subtitle="Buy 2 Get 1 Free"
        description="The Classic Books is on sale at Pragna"
        buttonText="Collections"
        boxStyle="deals-box2"
        buttonStyle="dealsbutton2"
      />
    </section>
  );
}
