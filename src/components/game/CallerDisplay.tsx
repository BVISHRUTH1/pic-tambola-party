import { Card } from "@/components/ui/card";
import { GameImage } from "@/pages/Index";

interface CallerDisplayProps {
  currentCall: GameImage | null;
  calledItems: GameImage[];
}

const CallerDisplay = ({ currentCall, calledItems }: CallerDisplayProps) => {
  const recentCalls = calledItems.slice(-3).reverse();

  return (
    <Card className="p-6 flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-center">📢 Current Call</h2>

      {/* Current Call */}
      <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-6 mb-6 min-h-[300px] flex items-center justify-center">
        {currentCall ? (
          <div className="text-center">
            {currentCall.emoji && (
              <div className="text-9xl mb-4">{currentCall.emoji}</div>
            )}
            {currentCall.imageUrl && (
              <img
                src={currentCall.imageUrl}
                alt={currentCall.desc}
                className="w-64 h-64 object-cover rounded-lg mx-auto"
              />
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-2">🎲</div>
            <p className="text-xl font-semibold">Ready!</p>
          </div>
        )}
      </div>

      {/* Recent Calls */}
      <div>
        <h3 className="text-lg font-bold mb-3">Recent Calls:</h3>
        <div className="space-y-2">
          {recentCalls.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-card rounded-lg p-4 shadow-sm flex items-center justify-center"
            >
              {item.emoji && <div className="text-5xl">{item.emoji}</div>}
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.desc}
                  className="w-20 h-20 object-cover rounded"
                />
              )}
            </div>
          ))}
          {recentCalls.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No calls yet
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CallerDisplay;
