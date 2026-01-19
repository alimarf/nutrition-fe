interface PhilosophyCardProps {
    title: string;
    description: string;
  }
  
  export const PhilosophyCard = ({ title, description }: PhilosophyCardProps) => {
    return (
      <div className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    );
  };