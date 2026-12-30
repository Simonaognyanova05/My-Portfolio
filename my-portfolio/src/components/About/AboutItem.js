export default function AboutItem({ information }) {
    return (
        <div className="left-image-post">
            <div className="row">
                <div className="col-md-6">
                    <div className="left-image">
                        <img src={information.img} alt="" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="right-text">
                        <h4>{information.subject}</h4>
                        <p>
                            {information.description}
                        </p>
                        {
                            information.link !== ""
                                ? <div className="white-button">
                                    <a href={information.link}>Read More</a>
                                </div>
                                : ""
                        }

                    </div>
                </div>
            </div>
        </div>
    );
}
