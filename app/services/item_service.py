from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, List
from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate


class ItemService:
    """Service for item operations."""

    @staticmethod
    async def get_item(db: AsyncSession, item_id: int) -> Optional[Item]:
        """Get item by ID."""
        result = await db.execute(select(Item).where(Item.id == item_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_items(
        db: AsyncSession, skip: int = 0, limit: int = 100
    ) -> List[Item]:
        """Get list of items."""
        result = await db.execute(select(Item).offset(skip).limit(limit))
        return list(result.scalars().all())

    @staticmethod
    async def get_items_by_owner(
        db: AsyncSession, owner_id: int, skip: int = 0, limit: int = 100
    ) -> List[Item]:
        """Get items by owner."""
        result = await db.execute(
            select(Item).where(Item.owner_id == owner_id).offset(skip).limit(limit)
        )
        return list(result.scalars().all())

    @staticmethod
    async def create_item(
        db: AsyncSession, item: ItemCreate, owner_id: int
    ) -> Item:
        """Create new item."""
        db_item = Item(
            title=item.title, description=item.description, owner_id=owner_id
        )
        db.add(db_item)
        await db.commit()
        await db.refresh(db_item)
        return db_item

    @staticmethod
    async def update_item(
        db: AsyncSession, item_id: int, item_update: ItemUpdate
    ) -> Optional[Item]:
        """Update item."""
        db_item = await ItemService.get_item(db, item_id)
        if not db_item:
            return None

        update_data = item_update.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_item, field, value)

        await db.commit()
        await db.refresh(db_item)
        return db_item

    @staticmethod
    async def delete_item(db: AsyncSession, item_id: int) -> bool:
        """Delete item."""
        db_item = await ItemService.get_item(db, item_id)
        if not db_item:
            return False

        await db.delete(db_item)
        await db.commit()
        return True
