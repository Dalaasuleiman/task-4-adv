    import { useState } from "react";
    import axios from "axios";
    import { Button, Card, Col, Form, Pagination, Row } from "react-bootstrap";
    import { IoSearchOutline } from "react-icons/io5";
    import { Link, useLoaderData, useNavigate } from "react-router-dom";
    import type { DataItemInterface } from "../interfaces";
    import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
    import { handleImageError } from "./Root";



    const ItemsPage = () => {
    const data = useLoaderData<DataItemInterface[]>();
    const navigate = useNavigate();

    const [items, setItems] = useState<DataItemInterface[]>(data);
    const [search , setSearch] = useState("");
    const [deleteId, setDeleteId] = useState<number | string | null>(null);
    const [isDeleting , setIsDeleting] = useState(false);
    const [currentPage , setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 8;
    const MAX_PAGES = 10;

    const handleConfirmDelete = async () => {
        if (deleteId === null) return;
        try {
        setIsDeleting(true);
        await axios.delete(
            `https://dashboard-back-api.wasmer.app/api/items/${deleteId}`,
            {
            headers: {
                Accept: "application/json",
                Authorization: localStorage.getItem("token"),
            },
            }
        );
        setItems((prev) => prev.filter((item) => item.id !== deleteId));
        setDeleteId(null);
        } catch (error) {
        console.error("Failed to delete item:", error);
        } finally {
        setIsDeleting(false);
        }
    };

    const filteredItems = search.trim()
        ? items.filter((item) =>
            item.name.toLowerCase().includes(search.trim().toLowerCase())
        )
        : items;

    const totalPages = Math.min(
        MAX_PAGES,
        Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE))
    );

    const safeCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const paginatedItems = filteredItems.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <div className="w-100 pt-4 px-110 bg-fd">
        <div className="w-664 mb-5 m-auto py-2 px-3 bg-white justify-content-between border-E5 rounded-3 d-flex align-items-center">
            <Form.Control
                type="search"
                placeholder="Search product by name "
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1); 
                }}
            className="border-0 shadow-none bg-transparent"
            />
            <IoSearchOutline className="c-ca" />
        </div>

        <div className="d-flex justify-content-end mb-4">
            <Button
            variant="warning"
            className="text-white fw-semibold px-4 py-14 mb-32 bg-FE"
            onClick={() => navigate("addItem")}
            >
            ADD NEW PRODUCT
            </Button>
        </div>

        <Row xs={1} sm={2} md={3} xl={4} className="row-gap-40 mb-5">
            {paginatedItems.map((item) => (
            <Col key={item.id}>
                <Card
                className="product-card border-0 rounded-4 overflow-hidden position-relative shadow-card"
                onClick={() => navigate(`/dashboard/item/${item.id}`)}
                >
                <Card.Img
                    variant="top"
                    src={item.image || "/assets/img/defaultProductImage.png"}
                    onError={handleImageError}
                    className="object-fit-contain"
                    style={{ height: "208px", width: "208px" }}
                />
                <div className="product-overlay d-flex flex-column justify-content-center align-items-center gap-3 p-3">
                    <h3 className="mb-4 fw-semibold fs-30 text-dark">{item.name}</h3>
                    <div className="d-flex gap-2">
                    <Link
                        to={`/dashboard/editItem/${item.id}`}
                        className="fs-14 bg-FE rounded-1 size-btn text-white px-3 py-2 btn btn-warning"
                        onClick={(event) => event.stopPropagation()}
                    >
                        Edit
                    </Link>
                    <Button
                        variant="danger"
                        className="fs-14 rounded-1 size-btn px-3"
                        onClick={(event) => {event.stopPropagation();setDeleteId(item.id); }}>delete</Button>
                    </div>
                </div>
                </Card>
            </Col>
            ))}
        </Row>

        <ConfirmDeleteModal
            show={deleteId !== null}
            isLoading={isDeleting}
            onHide={() => setDeleteId(null)}
            onConfirm={handleConfirmDelete}
        />
<div className="d-flex justify-content-center">
            <Pagination className="custom-pagination d-flex align-items-center justify-content-center gap-2 cursor-pointer">
            <Pagination.Prev
                disabled={safeCurrentPage === 1}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            />
            <Pagination.Item
                active={safeCurrentPage === 1}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() => setCurrentPage(1)}
            >
                1
            </Pagination.Item>
            <Pagination.Item
                active={safeCurrentPage === 2}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() => setCurrentPage(2)}
            >
                2
            </Pagination.Item>
            <Pagination.Item
                active={safeCurrentPage === 3}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() => setCurrentPage(3)}
            >
                3
            </Pagination.Item>
            <Pagination.Ellipsis linkClassName="d-flex align-items-center justify-content-center" />
            <Pagination.Item
                active={safeCurrentPage === MAX_PAGES}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() => setCurrentPage(MAX_PAGES)}
            >
                {MAX_PAGES}
            </Pagination.Item>
            <Pagination.Next
                disabled={safeCurrentPage >= totalPages}
                linkClassName="d-flex align-items-center justify-content-center"
                onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
            />
            </Pagination>
        </div>
        </div>
    );
    };

    export default ItemsPage;