import axios from "axios";
import React, { useRef, useState } from "react";
import { useEffect } from "react";
import { server } from "../../server";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AiOutlineArrowRight, AiOutlineSend } from "react-icons/ai";
import styles from "../../styles/styles";
import { TfiGallery } from "react-icons/tfi";
import socketIO from "socket.io-client";
import { format } from "timeago.js";
const ENDPOINT = "http://localhost:4000/";
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

const DashboardMessages = () => {
  const { seller, isLoading } = useSelector((state) => state.seller);
  const [conversations, setConversations] = useState([]);
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const [currentChat, setCurrentChat] = useState();
  const [messages, setMessages] = useState([]);
  const [userData, setUserData] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [activeStatus, setActiveStatus] = useState(false);
  const [images, setImages] = useState();
  const [open, setOpen] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    socketId.on("getMessage", (data) => {
      setArrivalMessage({
        sender: data.senderId,
        text: data.text,
        createdAt: Date.now(),
      });
    });
  }, []);

  useEffect(() => {
    arrivalMessage &&
      currentChat?.members.includes(arrivalMessage.sender) &&
      setMessages((prev) => [...prev, arrivalMessage]);
  }, [arrivalMessage, currentChat]);

  useEffect(() => {
    const getConversation = async () => {
      try {
        const resonse = await axios.get(
          `${server}/conversation/get-all-conversation-seller/${seller?._id}`,
          {
            withCredentials: true,
          },
        );

        setConversations(resonse.data.conversations);
      } catch (error) {
        // console.log(error);
      }
    };
    getConversation();
  }, [seller, messages]);

  useEffect(() => {
    if (seller) {
      const sellerId = seller?._id;
      socketId.emit("addUser", sellerId);
      socketId.on("getUsers", (data) => {
        setOnlineUsers(data);
      });
    }
  }, [seller]);

  const onlineCheck = (chat) => {
    const chatMembers = chat.members.find((member) => member !== seller?._id);
    const online = onlineUsers.find((user) => user.userId === chatMembers);

    return online ? true : false;
  };

  // get messages
  useEffect(() => {
    const getMessage = async () => {
      try {
        const response = await axios.get(
          `${server}/message/get-all-messages/${currentChat?._id}`,
        );
        setMessages(response.data.messages);
      } catch (error) {
        console.log(error);
      }
    };
    getMessage();
  }, [currentChat]);

  // create new message
  const sendMessageHandler = async (e) => {
    e.preventDefault();

    const message = {
      sender: seller._id,
      text: newMessage,
      conversationId: currentChat._id,
    };

    const receiverId = currentChat.members.find(
      (member) => member.id !== seller._id,
    );

    socketId.emit("sendMessage", {
      senderId: seller._id,
      receiverId,
      text: newMessage,
    });

    try {
      if (newMessage !== "") {
        await axios
          .post(`${server}/message/create-new-message`, message)
          .then((res) => {
            setMessages([...messages, res.data.message]);
            updateLastMessage();
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateLastMessage = async () => {
    socketId.emit("updateLastMessage", {
      lastMessage: newMessage,
      lastMessageId: seller._id,
    });

    await axios
      .put(`${server}/conversation/update-last-message/${currentChat._id}`, {
        lastMessage: newMessage,
        lastMessageId: seller._id,
      })
      .then((res) => {
        console.log(res.data.conversation);
        setNewMessage("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleImageUpload = async (e) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (reader.readyState === 2) {
        setImages(reader.result);
        imageSendingHandler(reader.result);
      }
    };

    reader.readAsDataURL(e.target.files[0]);
  };

  const imageSendingHandler = async (e) => {
    const receiverId = currentChat.members.find(
      (member) => member !== seller._id,
    );

    socketId.emit("sendMessage", {
      senderId: seller._id,
      receiverId,
      images: e,
    });

    try {
      await axios
        .post(`${server}/message/create-new-message`, {
          images: e,
          sender: seller._id,
          text: newMessage,
          conversationId: currentChat._id,
        })
        .then((res) => {
          setImages();
          setMessages([...messages, res.data.message]);
          updateLastMessageForImage();
        });
    } catch (error) {
      console.log(error);
    }
  };

  const updateLastMessageForImage = async () => {
    await axios.put(
      `${server}/conversation/update-last-message/${currentChat._id}`,
      {
        lastMessage: "Photo",
        lastMessageId: seller._id,
      },
    );
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ beahaviour: "smooth" });
  }, [messages]);

  return (
    <div className="w-[90%] bg-white m-5 h-[85vh] overflow-y-scroll rounded">
      {!open && (
        <>
          <h1 className="text-center text-[30px] py-3 font-Poppins">
            All Messages
          </h1>
          {/* All messages list */}
          {conversations &&
            conversations.map((item, index) => (
              <MessageList
                data={item}
                key={index}
                index={index}
                setOpen={setOpen}
                setCurrentChat={setCurrentChat}
                me={seller._id}
                setUserData={setUserData}
                userData={userData}
                online={onlineCheck(item)}
                setActiveStatus={setActiveStatus}
                isLoading={isLoading}
              />
            ))}
        </>
      )}

      {open && (
        <SellerInbox
          setOpen={setOpen}
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessageHandler={sendMessageHandler}
          messages={messages}
          sellerId={seller._id}
          userData={userData}
          activeStatus={activeStatus}
          scrollRef={scrollRef}
          setMessages={setMessages}
          handleImageUpload={handleImageUpload}
        />
      )}
    </div>
  );
};

const MessageList = ({
  data,
  index,
  setOpen,
  setCurrentChat,
  me,
  setUserData,
  online,
  setActiveStatus,
  isLoading,
}) => {
  console.log(data);
  const [user, setUser] = useState([]);
  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`/dashboard-messages?${id}`);
    setOpen(true);
  };
  const [active, setActive] = useState(0);

  useEffect(() => {
    const userId = data.members.find((user) => user != me);

    const getUser = async () => {
      try {
        const res = await axios.get(`${server}/user/user-info/${userId}`);
        setUser(res.data.user);
      } catch (error) {
        console.log(error);
      }
    };
    getUser();
  }, [me, data]);

  return (
    <div
      className={`
      w-full flex items-center p-4 mx-2 rounded-xl
      transition-all duration-300 cursor-pointer
      ${active === index ? "bg-purple-100 shadow-md" : "hover:bg-purple-50"}
    `}
      onClick={() =>
        setActive(index) ||
        handleClick(data._id) ||
        setCurrentChat(data) ||
        setUserData(user) ||
        setActiveStatus(online)
      }
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <img
          src={`${user?.avatar?.url}`}
          alt=""
          className="
          w-[55px] h-[55px]
          rounded-full
          object-cover
          border-2 border-purple-200
        "
        />

        {/* Online Status */}
        <div
          className={`
          absolute bottom-1 right-0
          w-[14px] h-[14px]
          rounded-full
          border-2 border-white
          ${online ? "bg-green-500" : "bg-gray-400"}
        `}
        />
      </div>

      {/* User Info */}
      <div className="ml-4 flex-1 overflow-hidden">
        <div className="flex items-center justify-between">
          <h1
            className="
            text-[17px]
            font-semibold
            text-gray-800
            truncate
          "
          >
            {user?.name}
          </h1>

          {online && (
            <span
              className="
              text-[11px]
              text-green-600
              font-medium
            "
            >
              Online
            </span>
          )}
        </div>

        <p
          className="
          text-[14px]
          text-gray-500
          mt-1
          truncate
        "
        >
          {!isLoading && data?.lastMessageId !== user?._id
            ? "You: "
            : user?.name?.split(" ")[0] + ": "}

          {data?.lastMessage}
        </p>
      </div>
    </div>
  );
};

const SellerInbox = ({
  scrollRef,
  setOpen,
  newMessage,
  setNewMessage,
  sendMessageHandler,
  messages,
  sellerId,
  userData,
  activeStatus,
  handleImageUpload,
}) => {
  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-gray-50">
      {/* Message Header */}
      <div
        className="
      w-full flex items-center justify-between
      p-4
      bg-gradient-to-r from-purple-600 to-purple-500
      shadow-md
    "
      >
        <div className="flex items-center">
          <div className="relative">
            <img
              src={`${userData?.avatar?.url}`}
              alt=""
              className="
              w-[55px]
              h-[55px]
              rounded-full
              object-cover
              border-2
              border-white
            "
            />

            {activeStatus && (
              <span
                className="
                absolute
                bottom-1
                right-0
                w-[14px]
                h-[14px]
                bg-green-400
                rounded-full
                border-2
                border-white
              "
              />
            )}
          </div>

          <div className="pl-3 text-white">
            <h1
              className="
            text-[18px]
            font-semibold
          "
            >
              {userData?.name}
            </h1>

            <p
              className="
            text-sm
            text-purple-100
          "
            >
              {activeStatus ? "Active Now" : "Offline"}
            </p>
          </div>
        </div>

        <AiOutlineArrowRight
          size={24}
          color="white"
          className="
          cursor-pointer
          hover:scale-110
          transition
        "
          onClick={() => setOpen(false)}
        />
      </div>

      {/* Messages Area */}
      <div
        className="
        px-4
        h-[65vh]
        py-4
        overflow-y-scroll
      "
      >
        {messages &&
          messages.map((item, index) => {
            return (
              <div
                key={index}
                className={`
                flex
                w-full
                my-3
                ${item.sender === sellerId ? "justify-end" : "justify-start"}
              `}
                ref={scrollRef}
              >
                {/* Receiver Avatar */}
                {item.sender !== sellerId && (
                  <img
                    src={`${userData?.avatar?.url}`}
                    className="
                    w-[38px]
                    h-[38px]
                    rounded-full
                    mr-3
                    object-cover
                  "
                    alt=""
                  />
                )}

                {/* Image Message */}
                {item.images && (
                  <img
                    src={`${item.images?.url}`}
                    className="
                    max-w-[220px]
                    h-auto
                    object-cover
                    rounded-2xl
                    shadow-md
                    mr-2
                  "
                    alt=""
                  />
                )}

                {/* Text Message */}
                {item.text !== "" && (
                  <div className="max-w-[70%]">
                    <div
                      className={`
                      px-4
                      py-2
                      rounded-2xl
                      shadow-sm
                      text-white
                      ${
                        item.sender === sellerId
                          ? "bg-purple-600 rounded-br-none"
                          : "bg-gray-700 rounded-bl-none"
                      }
                    `}
                    >
                      <p
                        className="
                      text-[15px]
                      break-words
                    "
                      >
                        {item.text}
                      </p>
                    </div>

                    <p
                      className="
                      text-[11px]
                      text-gray-500
                      mt-1
                    "
                    >
                      {format(item.createdAt)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Send Message */}
      <form
        aria-required={true}
        className="
        p-4
        flex
        items-center
        gap-3
        bg-white
        border-t
      "
        onSubmit={sendMessageHandler}
      >
        {/* Image Upload */}

        <div>
          <input
            type="file"
            id="image"
            className="hidden"
            onChange={handleImageUpload}
          />

          <label htmlFor="image">
            <TfiGallery
              className="
              cursor-pointer
              text-purple-600
              hover:scale-110
              transition
            "
              size={22}
            />
          </label>
        </div>

        {/* Input */}

        <div className="relative flex-1">
          <input
            type="text"
            required
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="
            w-full
            rounded-full
            border
            border-gray-300
            px-5
            py-3
            pr-12
            outline-none
            focus:ring-2
            focus:ring-purple-400
          "
          />

          <input type="submit" value="Send" className="hidden" id="send" />

          <label htmlFor="send">
            <AiOutlineSend
              size={22}
              className="
              absolute
              right-4
              top-3
              cursor-pointer
              text-purple-600
              hover:scale-110
              transition
            "
            />
          </label>
        </div>
      </form>
    </div>
  );
};

export default DashboardMessages;
