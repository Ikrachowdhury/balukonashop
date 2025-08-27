import { reviewsData } from "data/reviews";

const CustomerReview = () => {
    return (
        <div className="container mx-auto my-8">
            <div className="mx-4 my-8">
                <p className="sm:text-[40px] text-[25px] opacity-70 ">Customers Review</p>
            </div>
            <div>
                <div className="mt-4">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 lg:gap-4 gap-2 mx-4 md:mx-10 xl:mx-0">
                    {reviewsData?.length ? (
                        reviewsData.map((item, index) => {
                            return (
                                <div key={index} className={" bg-white shadow-md rounded-[10px] overflow-hidden hover:shadow-xl  lg:mx-4 mx-2 my-2"}>
                                    <div>
                                        <div className="relative group">
                                            <img
                                                src={item?.imgpath}
                                                alt={item?.name}
                                                className="  object-cover  object-top "
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <p className="text-red-600">No Data Available now</p>
                    )}
                </div>
            </div>
            </div>
        </div>
    )
}

export default CustomerReview;