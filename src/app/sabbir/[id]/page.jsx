'use client';

import { useRouter } from "next/navigation";



const DynamicRoute = () => {
  const router = useRouter();
  console.log('Router', router);


    return (
        <div>
            <h3>This is dynamic route! for </h3>
        </div>
    );
};

export default DynamicRoute;