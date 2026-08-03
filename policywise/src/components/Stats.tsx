const Stats = () => {
  const stats = [
    { label: 'Settlement Ratio', value: '98.5%' },
    { label: 'Policies Issued', value: '1.2M+' },
    { label: 'Support Availability', value: '24/7' },
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4">
        {/*
          1. Using correct Tailwind syntax for a large custom gap.
             This creates a 160-pixel gap.
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[480px] text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              {/*
                2. Added `whitespace-nowrap` to prevent the label from breaking into two lines.
                   Also reordered the label and value to match the screenshot.
              */}
              <p className="text-[#263238] whitespace-nowrap">{stat.label}</p>
              <p className="text-4xl font-bold text-[#FF6B00]">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;