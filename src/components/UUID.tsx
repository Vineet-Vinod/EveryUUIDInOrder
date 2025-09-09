type UUIDProps = {
  startNum: bigint
}

export default function UUID({startNum}: UUIDProps) {
  function convertToUUID(num: bigint): string {
    const digits = Array(32).fill("");   
    for (let i = 31; i >= 0; i--) {
      if (i == 12) {
        digits[i] = "4";
      } else if (i == 16) {
        digits[i] = ((num & 7n) + 8n).toString(16);
        num >>= 2n;
      } else {
        digits[i] = (num & 15n).toString(16);
        num >>= 4n;
      }
    }
    return `${digits.slice(0,8).join('')}-${digits.slice(8,12).join('')}-${digits.slice(12,16).join('')}-${digits.slice(16,20).join('')}-${digits.slice(20,32).join('')}`;
  }

  return (
    <div className="basis-99/100 flex flex-col items-center">
      {(() => {
        const rows = [];
        for (let i = 0; i < 15; i++) {
          rows.push(<p key={i} className="text-3xl m-1"> {convertToUUID(startNum + BigInt(i))} </p>);
        }
        return rows;
      })()}
    </div>
  )
}
