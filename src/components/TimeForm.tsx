import { useState } from 'react';
import {Input} from '@/components/ui/input';
import { Button } from '@/components/ui/button';

 interface Props{
  onAdd: (activity: string, hours: number) => void;
 }

  const TimeForm = ({onAdd}:Props) => {
    const [activity,setActivity] = useState("");
    const [hours,setHours] = useState("");

    const handelSubmit =() =>{
        if(!activity.trim() || !hours) {
            alert("etahachum fill pannula");
        }
        onAdd(activity, Number(hours));
        setActivity("");
        setHours("");
    }


  return (
    <div>
        <Input
        placeholder='Activity (e.g summa)'
        value={activity} onChange={(e)=>setActivity(e.target.value)}/>
        <Input 
        type='number'
        placeholder='Hours (e.g 6)'
        value={hours} onChange={(e)=>setHours(e.target.value)}/>

        <Button className='w-full' onClick={handelSubmit}>enna pannuva</Button>
    </div>
  )
}

export default TimeForm