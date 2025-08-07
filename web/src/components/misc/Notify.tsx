import React from 'react';
import useNotifyStore from '../../store/useNotifyStore';

const Notify: React.FC = React.memo(() => {

    const { notifications } = useNotifyStore();

    return (
        <div className="w-[20.25rem] max-h-full absolute right-3 top-44 space-y-5">
            {notifications.map((notify) => (
                <div key={notify.id} className={`w-full min-h-16 relative flex items-center justify-center flex-col rounded-[0.247rem] border-[1.186px] border-solid border-[#142933] bg-[#142933]
                        ${notify.isExiting
                        ? 'animate-slideOut'
                        : 'animate-slideIn'
                    }
                    `}>
                    <div className="w-[2.90494rem] h-[2.90494rem] absolute left-[0.81rem] flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="47" height="48" viewBox="0 0 47 48" fill="none" className='w-full h-full absolute'>
                            <path d="M19.5928 2.29785C21.9471 1.04118 24.7905 1.08253 27.1123 2.42285L40.1963 9.97656L40.418 10.1104C42.6837 11.521 44.0693 14.0044 44.0693 16.6855V31.793C44.0693 34.4742 42.6838 36.9585 40.418 38.3691L40.1963 38.502L27.1123 46.0557C24.7906 47.396 21.9471 47.4382 19.5928 46.1816L19.3662 46.0557L6.28223 38.502C3.88558 37.1181 2.40918 34.5604 2.40918 31.793V16.6855C2.40919 13.918 3.8855 11.3603 6.28223 9.97656L19.3662 2.42285L19.5928 2.29785Z" fill="#142933" stroke={`
                                ${notify.type == 'success' ? '#81CD64' :
                                    notify.type == 'info' ? '#42C0ED' :
                                        notify.type == 'warning' ? '#FFEC4D' : '#B54036'
                                }
                                `} stroke-width="1.40845" />
                        </svg>
                        <i className={`${notify.icon} absolute text-[1.1875rem] drop-shadow-${notify.type}
                            ${notify.type == 'success' ? 'text-[#81CD64]' :
                                notify.type == 'info' ? 'text-[#42C0ED]' :
                                    notify.type == 'warning' ? 'text-[#FFEC4D]' : 'text-[#B54036]'}
                            `}></i>
                    </div>
                    <div className={`mt-[0.31rem] absolute top-[0.2rem] left-[4.31rem] uppercase text-[1rem] font-bold
                        ${notify.type == 'success' ? 'text-[#81CD64]' :
                            notify.type == 'info' ? 'text-[#42C0ED]' :
                                notify.type == 'warning' ? 'text-[#FFEC4D]' : 'text-[#B54036]'}
                            `}>{notify.title}</div>
                    <div className="w-[15.25rem] text-white text-[0.9rem] font-bold mt-[2rem] ml-[4.31rem] mb-[0.5rem]" dangerouslySetInnerHTML={{ __html: notify.message }}></div>
                </div>
            ))}
        </div>
    );
});

export default Notify;
